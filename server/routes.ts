import type { Express, RequestHandler } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCustomerSchema, insertProductSchema, insertReviewSchema } from "@shared/schema";
import { z } from "zod";
import { setupAuth, isAuthenticated, registerAuthRoutes, authStorage } from "./replit_integrations/auth";
// PayPal imports - conditionally loaded based on credentials availability
let createPaypalOrder: any, capturePaypalOrder: any, loadPaypalDefault: any;
let paypalEnabled = false;

async function initPayPal() {
  try {
    if (process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET) {
      const paypal = await import("./paypal");
      createPaypalOrder = paypal.createPaypalOrder;
      capturePaypalOrder = paypal.capturePaypalOrder;
      loadPaypalDefault = paypal.loadPaypalDefault;
      paypalEnabled = true;
      console.log("PayPal integration enabled");
    } else {
      console.log("PayPal integration disabled - missing credentials");
    }
  } catch (error) {
    console.log("PayPal integration disabled - initialization failed:", error);
  }
}

// Admin middleware - check if user is authenticated AND is an admin
const isAdmin: RequestHandler = async (req, res, next) => {
  const user = req.user as any;
  if (!user?.claims?.sub) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  
  const dbUser = await authStorage.getUser(user.claims.sub);
  if (!dbUser?.isAdmin) {
    return res.status(403).json({ message: "Admin access required" });
  }
  
  next();
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Setup authentication (must be before other routes)
  await setupAuth(app);
  registerAuthRoutes(app);
  
  // Initialize PayPal if credentials are available
  await initPayPal();
  
  // ============ PAYPAL PAYMENT ROUTES ============
  // PayPal integration routes for javascript_paypal blueprint
  
  // Check if PayPal is enabled
  app.get("/api/payment-methods", (req, res) => {
    res.json({
      paypal: paypalEnabled,
      card: true, // Stripe/Card always available
    });
  });
  
  app.get("/api/paypal/setup", async (req, res) => {
    if (!paypalEnabled) {
      return res.status(503).json({ error: "PayPal not configured" });
    }
    await loadPaypalDefault(req, res);
  });

  app.post("/api/paypal/order", async (req, res) => {
    if (!paypalEnabled) {
      return res.status(503).json({ error: "PayPal not configured" });
    }
    await createPaypalOrder(req, res);
  });

  app.post("/api/paypal/order/:orderID/capture", async (req, res) => {
    if (!paypalEnabled) {
      return res.status(503).json({ error: "PayPal not configured" });
    }
    await capturePaypalOrder(req, res);
  });
  
  // ============ CUSTOMERS ============
  
  // Register customer (email required before purchase)
  app.post("/api/customers/register", async (req, res) => {
    try {
      const { email, name, phone, preferredLanguage } = req.body;
      
      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }
      
      // Check if customer already exists
      let customer = await storage.getCustomerByEmail(email);
      
      if (customer) {
        return res.json({ customerId: customer.id, existing: true });
      }
      
      // Create new customer
      customer = await storage.createCustomer({
        email,
        name: name || null,
        phone: phone || null,
        preferredLanguage: preferredLanguage || "en",
        country: null,
        stripeCustomerId: null,
      });
      
      res.json({ customerId: customer.id, existing: false });
    } catch (error) {
      console.error("Customer registration error:", error);
      res.status(500).json({ error: "Failed to register customer" });
    }
  });
  
  // Get customer by ID
  app.get("/api/customers/:id", async (req, res) => {
    try {
      const customer = await storage.getCustomer(req.params.id);
      if (!customer) {
        return res.status(404).json({ error: "Customer not found" });
      }
      res.json(customer);
    } catch (error) {
      res.status(500).json({ error: "Failed to get customer" });
    }
  });
  
  // ============ PRODUCTS ============
  
  // Get all products
  app.get("/api/products", async (req, res) => {
    try {
      const allProducts = await storage.getAllProducts();
      res.json(allProducts);
    } catch (error) {
      console.error("Get products error:", error);
      res.status(500).json({ error: "Failed to get products" });
    }
  });
  
  // Get featured products
  app.get("/api/products/featured", async (req, res) => {
    try {
      const featured = await storage.getFeaturedProducts();
      res.json(featured);
    } catch (error) {
      res.status(500).json({ error: "Failed to get featured products" });
    }
  });

  // Get best sellers based on purchase data
  app.get("/api/products/best-sellers", async (req, res) => {
    try {
      const bestSellers = await storage.getBestSellers();
      res.json(bestSellers);
    } catch (error) {
      res.status(500).json({ error: "Failed to get best sellers" });
    }
  });
  
  // Get related products by category
  app.get("/api/products/related/:category", async (req, res) => {
    try {
      const related = await storage.getProductsByCategory(req.params.category);
      res.json(related);
    } catch (error) {
      res.status(500).json({ error: "Failed to get related products" });
    }
  });
  
  // Get product by ID
  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to get product" });
    }
  });
  
  // NOTE: Product creation/update/delete moved to /api/admin/products (protected routes)
  
  // ============ CATEGORIES ============
  
  // Get all categories
  app.get("/api/categories", async (req, res) => {
    try {
      const allCategories = await storage.getAllCategories();
      res.json(allCategories);
    } catch (error) {
      res.status(500).json({ error: "Failed to get categories" });
    }
  });
  
  // Get category by slug
  app.get("/api/categories/:slug", async (req, res) => {
    try {
      const category = await storage.getCategoryBySlug(req.params.slug);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: "Failed to get category" });
    }
  });
  
  // ============ REVIEWS ============
  
  // Get featured reviews (random for homepage) - Must be before :productId route
  app.get("/api/reviews/featured", async (req, res) => {
    try {
      const featured = await storage.getFeaturedReviews();
      res.json(featured);
    } catch (error) {
      res.status(500).json({ error: "Failed to get featured reviews" });
    }
  });
  
  // Get reviews for a product
  app.get("/api/reviews/:productId", async (req, res) => {
    try {
      const productReviews = await storage.getReviewsByProduct(req.params.productId);
      res.json(productReviews);
    } catch (error) {
      res.status(500).json({ error: "Failed to get reviews" });
    }
  });
  
  // Create review
  app.post("/api/reviews", async (req, res) => {
    try {
      const { productId, customerId, customerName, customerEmail, rating, comment } = req.body;
      
      if (!productId || !customerName || !customerEmail || !rating) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      
      const review = await storage.createReview({
        productId,
        customerId: customerId || null,
        customerName,
        customerEmail,
        rating: parseInt(rating),
        comment: comment || null,
      });
      
      res.json(review);
    } catch (error) {
      console.error("Create review error:", error);
      res.status(500).json({ error: "Failed to create review" });
    }
  });
  
  // Get product rating
  app.get("/api/products/:id/rating", async (req, res) => {
    try {
      const rating = await storage.getProductAverageRating(req.params.id);
      res.json(rating);
    } catch (error) {
      res.status(500).json({ error: "Failed to get rating" });
    }
  });
  
  // ============ CHECKOUT ============
  
  app.post("/api/checkout", async (req, res) => {
    try {
      const { customerId, items, subtotal, shippingCost, total, shippingAddress, customerNote } = req.body;
      
      if (!customerId || !items || items.length === 0) {
        return res.status(400).json({ error: "Invalid checkout data" });
      }
      
      // Create order
      const order = await storage.createOrder({
        customerId,
        items,
        subtotal,
        shippingCost,
        total,
        currency: "USD",
        status: "pending",
        shippingAddress,
        customerNote: customerNote || null,
        stripePaymentIntentId: null,
      });
      
      // In a real implementation, we would create a Stripe checkout session here
      // For now, return the order ID
      res.json({ orderId: order.id });
    } catch (error) {
      console.error("Checkout error:", error);
      res.status(500).json({ error: "Checkout failed" });
    }
  });
  
  // ============ SHIPPING ============
  
  // Get shipping rates
  app.get("/api/shipping-rates", async (req, res) => {
    try {
      const rates = await storage.getAllShippingRates();
      res.json(rates);
    } catch (error) {
      res.status(500).json({ error: "Failed to get shipping rates" });
    }
  });
  
  // Calculate shipping
  app.post("/api/calculate-shipping", async (req, res) => {
    try {
      const { countryCode, weight } = req.body;
      
      const rate = await storage.getShippingRate(countryCode);
      if (!rate) {
        return res.status(404).json({ error: "Shipping not available to this country" });
      }
      
      const shippingCost = parseFloat(rate.baseRate) + (weight * parseFloat(rate.perKgRate));
      res.json({ cost: shippingCost, currency: rate.currency });
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate shipping" });
    }
  });
  
  // ============ CURRENCIES ============
  
  app.get("/api/currencies", async (req, res) => {
    try {
      const allCurrencies = await storage.getAllCurrencies();
      res.json(allCurrencies);
    } catch (error) {
      res.status(500).json({ error: "Failed to get currencies" });
    }
  });
  
  // ============ ORDERS ============
  
  // Get order by ID
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to get order" });
    }
  });
  
  // Get orders by customer
  app.get("/api/customers/:customerId/orders", async (req, res) => {
    try {
      const customerOrders = await storage.getOrdersByCustomer(req.params.customerId);
      res.json(customerOrders);
    } catch (error) {
      res.status(500).json({ error: "Failed to get orders" });
    }
  });
  
  // ============ ADMIN ROUTES ============
  
  // Get admin dashboard stats
  app.get("/api/admin/stats", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      console.error("Admin stats error:", error);
      res.status(500).json({ error: "Failed to get admin stats" });
    }
  });
  
  // Get product sales analytics
  app.get("/api/admin/product-sales", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const productSales = await storage.getProductSalesAnalytics();
      res.json(productSales);
    } catch (error) {
      res.status(500).json({ error: "Failed to get product sales" });
    }
  });
  
  // Get all orders (admin)
  app.get("/api/admin/orders", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const allOrders = await storage.getAllOrders();
      res.json(allOrders);
    } catch (error) {
      res.status(500).json({ error: "Failed to get orders" });
    }
  });
  
  // Get orders with customer details (admin)
  app.get("/api/admin/orders-detailed", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const ordersWithCustomers = await storage.getOrdersWithCustomers();
      res.json(ordersWithCustomers);
    } catch (error) {
      res.status(500).json({ error: "Failed to get detailed orders" });
    }
  });
  
  // Get detailed revenue breakdown (admin)
  app.get("/api/admin/revenue-detailed", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const revenue = await storage.getDetailedRevenue();
      res.json(revenue);
    } catch (error) {
      res.status(500).json({ error: "Failed to get detailed revenue" });
    }
  });
  
  // Update order status (admin)
  app.patch("/api/admin/orders/:id/status", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { status } = req.body;
      const order = await storage.updateOrderStatus(req.params.id, status);
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to update order status" });
    }
  });

  // Delete order (admin)
  app.delete("/api/admin/orders/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteOrder(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete order" });
    }
  });

  // Reset all sales/orders (admin)
  app.delete("/api/admin/orders", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteAllOrders();
      res.json({ success: true, message: "All orders deleted" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete all orders" });
    }
  });

  // Delete customer (admin)
  app.delete("/api/admin/customers/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteCustomer(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete customer" });
    }
  });
  
  // Get all users (admin)
  app.get("/api/admin/users", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const allUsers = await storage.getAllUsers();
      res.json(allUsers);
    } catch (error) {
      res.status(500).json({ error: "Failed to get users" });
    }
  });
  
  // Toggle user admin status
  app.patch("/api/admin/users/:id/toggle-admin", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const user = await storage.toggleUserAdmin(req.params.id);
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to toggle admin status" });
    }
  });

  // Delete user (admin)
  app.delete("/api/admin/users/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteUser(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete user" });
    }
  });
  
  // Get all customers (admin)
  app.get("/api/admin/customers", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const allCustomers = await storage.getAllCustomers();
      res.json(allCustomers);
    } catch (error) {
      res.status(500).json({ error: "Failed to get customers" });
    }
  });
  
  // Protect product modification routes with admin middleware
  app.post("/api/admin/products", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const parsed = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(parsed);
      res.json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create product" });
    }
  });
  
  app.patch("/api/admin/products/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const product = await storage.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to update product" });
    }
  });
  
  app.delete("/api/admin/products/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // ============ CATEGORY MANAGEMENT (ADMIN) ============
  
  // Create category
  app.post("/api/admin/categories", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { nameEn, nameAr, descriptionEn, descriptionAr, image, slug } = req.body;
      if (!nameEn || !nameAr || !slug) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      const category = await storage.createCategory({
        nameEn,
        nameAr,
        descriptionEn: descriptionEn || null,
        descriptionAr: descriptionAr || null,
        image: image || null,
        slug,
      });
      res.json(category);
    } catch (error) {
      console.error("Create category error:", error);
      res.status(500).json({ error: "Failed to create category" });
    }
  });

  // Update category
  app.patch("/api/admin/categories/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const category = await storage.updateCategory(req.params.id, req.body);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: "Failed to update category" });
    }
  });

  // Delete category
  app.delete("/api/admin/categories/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteCategory(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete category" });
    }
  });

  // Reorder categories
  app.post("/api/admin/categories/reorder", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { orderedIds } = req.body;
      if (!orderedIds || !Array.isArray(orderedIds)) {
        return res.status(400).json({ error: "orderedIds array required" });
      }
      await storage.reorderCategories(orderedIds);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to reorder categories" });
    }
  });

  // ============ REVIEWS MANAGEMENT (ADMIN) ============
  
  // Get all reviews (admin)
  app.get("/api/admin/reviews", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const allReviews = await storage.getAllReviews();
      res.json(allReviews);
    } catch (error) {
      res.status(500).json({ error: "Failed to get reviews" });
    }
  });

  // Update review (admin)
  app.patch("/api/admin/reviews/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const review = await storage.updateReview(req.params.id, req.body);
      if (!review) {
        return res.status(404).json({ error: "Review not found" });
      }
      res.json(review);
    } catch (error) {
      res.status(500).json({ error: "Failed to update review" });
    }
  });

  // Delete review (admin)
  app.delete("/api/admin/reviews/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteReview(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete review" });
    }
  });

  return httpServer;
}
