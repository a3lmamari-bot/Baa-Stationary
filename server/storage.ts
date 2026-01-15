import { 
  customers, products, categories, reviews, cartItems, orders, shippingRates, currencies,
  type Customer, type InsertCustomer,
  type Product, type InsertProduct,
  type Category, type InsertCategory,
  type Review, type InsertReview,
  type CartItem, type InsertCartItem,
  type Order, type InsertOrder,
  type ShippingRate, type InsertShippingRate,
  type Currency, type InsertCurrency,
  users,
  type User
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, count, sum } from "drizzle-orm";

export interface IStorage {
  // Customers
  getCustomer(id: string): Promise<Customer | undefined>;
  getCustomerByEmail(email: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, data: Partial<InsertCustomer>): Promise<Customer | undefined>;
  
  // Products
  getProduct(id: string): Promise<Product | undefined>;
  getAllProducts(): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getBestSellers(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, data: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<void>;
  
  // Categories
  getCategory(id: string): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  getAllCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, data: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<void>;
  reorderCategories(orderedIds: string[]): Promise<void>;
  
  // Reviews
  getReview(id: string): Promise<Review | undefined>;
  getReviewsByProduct(productId: string): Promise<Review[]>;
  getFeaturedReviews(): Promise<Review[]>;
  getAllReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  updateReview(id: string, data: Partial<InsertReview & { approved: boolean }>): Promise<Review | undefined>;
  deleteReview(id: string): Promise<void>;
  approveReview(id: string): Promise<void>;
  getProductAverageRating(productId: string): Promise<{ average: number; count: number }>;
  
  // Cart
  getCartItems(sessionId: string): Promise<CartItem[]>;
  addCartItem(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<void>;
  removeCartItem(id: string): Promise<void>;
  clearCart(sessionId: string): Promise<void>;
  
  // Orders
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByCustomer(customerId: string): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  deleteOrder(id: string): Promise<void>;
  deleteAllOrders(): Promise<void>;
  
  // Customers (additional)
  deleteCustomer(id: string): Promise<void>;
  
  // Shipping
  getShippingRate(countryCode: string): Promise<ShippingRate | undefined>;
  getAllShippingRates(): Promise<ShippingRate[]>;
  
  // Currencies
  getCurrency(code: string): Promise<Currency | undefined>;
  getAllCurrencies(): Promise<Currency[]>;
  
  // Users (admin)
  getAllUsers(): Promise<User[]>;
  toggleUserAdmin(id: string): Promise<User | undefined>;
  deleteUser(id: string): Promise<void>;
  
  // Admin analytics
  getAdminStats(): Promise<{
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
  }>;
  getProductSalesAnalytics(): Promise<Array<{
    productId: string;
    productName: string;
    totalSold: number;
    revenue: number;
  }>>;
  getAllOrders(): Promise<Order[]>;
  getAllCustomers(): Promise<Customer[]>;
}

export class DatabaseStorage implements IStorage {
  // Customers
  async getCustomer(id: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer;
  }

  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.email, email));
    return customer;
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [created] = await db.insert(customers).values(customer).returning();
    return created;
  }

  async updateCustomer(id: string, data: Partial<InsertCustomer>): Promise<Customer | undefined> {
    const [updated] = await db.update(customers).set(data).where(eq(customers.id, id)).returning();
    return updated;
  }

  // Products
  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getAllProducts(): Promise<Product[]> {
    return db.select().from(products).orderBy(desc(products.createdAt));
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return db.select().from(products).where(eq(products.featured, true)).limit(6);
  }

  async getBestSellers(): Promise<Product[]> {
    // Get product sales data from orders and return top selling products
    const allOrders = await db.select().from(orders);
    
    const productSales: Record<string, number> = {};
    
    for (const order of allOrders) {
      const items = order.items as Array<{ productId?: string; id?: string; quantity: number }>;
      if (Array.isArray(items)) {
        for (const item of items) {
          const productId = item.productId || item.id;
          if (productId) {
            if (!productSales[productId]) {
              productSales[productId] = 0;
            }
            productSales[productId] += item.quantity || 1;
          }
        }
      }
    }
    
    // Sort by sales and get top product IDs
    const topProductIds = Object.entries(productSales)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([id]) => id);
    
    if (topProductIds.length === 0) {
      // No sales yet, return some products
      return db.select().from(products).limit(8);
    }
    
    // Fetch the products
    const allProducts = await db.select().from(products);
    const productMap = new Map(allProducts.map(p => [p.id, p]));
    
    // Return products in order of sales
    const result: Product[] = [];
    for (const id of topProductIds) {
      const product = productMap.get(id);
      if (product) {
        result.push(product);
      }
    }
    
    return result;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return db.select().from(products).where(eq(products.category, category));
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [created] = await db.insert(products).values(product).returning();
    return created;
  }

  async updateProduct(id: string, data: Partial<InsertProduct>): Promise<Product | undefined> {
    const [updated] = await db.update(products).set(data).where(eq(products.id, id)).returning();
    return updated;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  // Categories
  async getCategory(id: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.slug, slug));
    return category;
  }

  async getAllCategories(): Promise<Category[]> {
    return db.select().from(categories).orderBy(categories.sortOrder);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const maxOrder = await db.select({ max: sql<number>`COALESCE(MAX(${categories.sortOrder}), 0)` }).from(categories);
    const nextOrder = (maxOrder[0]?.max || 0) + 1;
    const [created] = await db.insert(categories).values({ ...category, sortOrder: nextOrder }).returning();
    return created;
  }

  async updateCategory(id: string, data: Partial<InsertCategory>): Promise<Category | undefined> {
    const [updated] = await db.update(categories).set(data).where(eq(categories.id, id)).returning();
    return updated;
  }

  async deleteCategory(id: string): Promise<void> {
    await db.delete(categories).where(eq(categories.id, id));
  }

  async reorderCategories(orderedIds: string[]): Promise<void> {
    for (let i = 0; i < orderedIds.length; i++) {
      await db.update(categories).set({ sortOrder: i }).where(eq(categories.id, orderedIds[i]));
    }
  }

  // Reviews
  async getReview(id: string): Promise<Review | undefined> {
    const [review] = await db.select().from(reviews).where(eq(reviews.id, id));
    return review;
  }

  async getReviewsByProduct(productId: string): Promise<Review[]> {
    return db.select().from(reviews)
      .where(and(eq(reviews.productId, productId), eq(reviews.approved, true)))
      .orderBy(desc(reviews.createdAt));
  }

  async getFeaturedReviews(): Promise<Review[]> {
    return db.select().from(reviews)
      .where(eq(reviews.approved, true))
      .orderBy(sql`RANDOM()`)
      .limit(6);
  }

  async getAllReviews(): Promise<Review[]> {
    return db.select().from(reviews).orderBy(desc(reviews.createdAt));
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [created] = await db.insert(reviews).values({ ...review, approved: true }).returning();
    return created;
  }

  async updateReview(id: string, data: Partial<InsertReview & { approved: boolean }>): Promise<Review | undefined> {
    const [updated] = await db.update(reviews).set(data).where(eq(reviews.id, id)).returning();
    return updated;
  }

  async deleteReview(id: string): Promise<void> {
    await db.delete(reviews).where(eq(reviews.id, id));
  }

  async approveReview(id: string): Promise<void> {
    await db.update(reviews).set({ approved: true }).where(eq(reviews.id, id));
  }

  async getProductAverageRating(productId: string): Promise<{ average: number; count: number }> {
    const result = await db.select({
      average: sql<number>`COALESCE(AVG(${reviews.rating}), 0)`,
      count: sql<number>`COUNT(*)::int`
    }).from(reviews).where(and(eq(reviews.productId, productId), eq(reviews.approved, true)));
    
    return { 
      average: Number(result[0]?.average) || 0, 
      count: Number(result[0]?.count) || 0 
    };
  }

  // Cart
  async getCartItems(sessionId: string): Promise<CartItem[]> {
    return db.select().from(cartItems).where(eq(cartItems.sessionId, sessionId));
  }

  async addCartItem(item: InsertCartItem): Promise<CartItem> {
    const [created] = await db.insert(cartItems).values(item).returning();
    return created;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<void> {
    await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, id));
  }

  async removeCartItem(id: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(sessionId: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
  }

  // Orders
  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order;
  }

  async getOrdersByCustomer(customerId: string): Promise<Order[]> {
    return db.select().from(orders)
      .where(eq(orders.customerId, customerId))
      .orderBy(desc(orders.createdAt));
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [created] = await db.insert(orders).values(order).returning();
    return created;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const [updated] = await db.update(orders).set({ status }).where(eq(orders.id, id)).returning();
    return updated;
  }

  async deleteOrder(id: string): Promise<void> {
    await db.delete(orders).where(eq(orders.id, id));
  }

  async deleteAllOrders(): Promise<void> {
    await db.delete(orders);
  }

  async deleteCustomer(id: string): Promise<void> {
    await db.delete(customers).where(eq(customers.id, id));
  }

  // Shipping
  async getShippingRate(countryCode: string): Promise<ShippingRate | undefined> {
    const [rate] = await db.select().from(shippingRates).where(eq(shippingRates.countryCode, countryCode));
    return rate;
  }

  async getAllShippingRates(): Promise<ShippingRate[]> {
    return db.select().from(shippingRates);
  }

  // Currencies
  async getCurrency(code: string): Promise<Currency | undefined> {
    const [currency] = await db.select().from(currencies).where(eq(currencies.code, code));
    return currency;
  }

  async getAllCurrencies(): Promise<Currency[]> {
    return db.select().from(currencies);
  }

  // Users (admin)
  async getAllUsers(): Promise<User[]> {
    return db.select().from(users).orderBy(desc(users.createdAt));
  }

  async toggleUserAdmin(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    if (!user) return undefined;
    
    const [updated] = await db.update(users)
      .set({ isAdmin: !user.isAdmin })
      .where(eq(users.id, id))
      .returning();
    return updated;
  }

  async deleteUser(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }
  
  // Admin analytics
  async getAdminStats(): Promise<{
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
  }> {
    const [revenueResult] = await db.select({
      total: sql<number>`COALESCE(SUM(${orders.total}::numeric), 0)`
    }).from(orders).where(eq(orders.status, 'completed'));
    
    const [orderCount] = await db.select({ count: count() }).from(orders);
    const [customerCount] = await db.select({ count: count() }).from(customers);
    const [productCount] = await db.select({ count: count() }).from(products);
    
    return {
      totalRevenue: Number(revenueResult?.total) || 0,
      totalOrders: orderCount?.count || 0,
      totalCustomers: customerCount?.count || 0,
      totalProducts: productCount?.count || 0
    };
  }

  async getProductSalesAnalytics(): Promise<Array<{
    productId: string;
    productName: string;
    totalSold: number;
    revenue: number;
  }>> {
    // Get all completed orders and aggregate product sales from items
    const allOrders = await db.select().from(orders);
    
    const productSales: Record<string, { totalSold: number; revenue: number }> = {};
    
    for (const order of allOrders) {
      const items = order.items as Array<{ id: string; quantity: number; price: number }>;
      if (Array.isArray(items)) {
        for (const item of items) {
          if (!productSales[item.id]) {
            productSales[item.id] = { totalSold: 0, revenue: 0 };
          }
          productSales[item.id].totalSold += item.quantity || 1;
          productSales[item.id].revenue += (item.price || 0) * (item.quantity || 1);
        }
      }
    }
    
    // Get product names
    const allProducts = await db.select().from(products);
    const productMap = new Map(allProducts.map(p => [p.id, p]));
    
    return Object.entries(productSales).map(([productId, data]) => ({
      productId,
      productName: productMap.get(productId)?.nameEn || 'Unknown Product',
      totalSold: data.totalSold,
      revenue: data.revenue
    })).sort((a, b) => b.revenue - a.revenue);
  }

  async getAllOrders(): Promise<Order[]> {
    return db.select().from(orders).orderBy(desc(orders.createdAt));
  }

  async getAllCustomers(): Promise<Customer[]> {
    return db.select().from(customers).orderBy(desc(customers.createdAt));
  }

  // Get orders with customer details
  async getOrdersWithCustomers(): Promise<Array<Order & { customer: Customer | null }>> {
    const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
    const customerIds = Array.from(new Set(allOrders.map(o => o.customerId)));
    
    const allCustomers = customerIds.length > 0 
      ? await db.select().from(customers)
      : [];
    
    const customerMap = new Map(allCustomers.map(c => [c.id, c]));
    
    return allOrders.map(order => ({
      ...order,
      customer: customerMap.get(order.customerId) || null
    }));
  }

  // Get detailed revenue breakdown
  async getDetailedRevenue(): Promise<Array<{
    orderId: string;
    orderDate: Date | null;
    customerId: string;
    customerEmail: string;
    customerName: string;
    items: Array<{ productId: string; productName: string; quantity: number; price: number }>;
    total: string;
    status: string;
  }>> {
    const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
    const customerIds = Array.from(new Set(allOrders.map(o => o.customerId)));
    
    const allCustomers = customerIds.length > 0 
      ? await db.select().from(customers)
      : [];
    const allProducts = await db.select().from(products);
    
    const customerMap = new Map(allCustomers.map(c => [c.id, c]));
    const productMap = new Map(allProducts.map(p => [p.id, p]));
    
    return allOrders.map(order => {
      const customer = customerMap.get(order.customerId);
      const orderItems = order.items as Array<{ id: string; quantity: number; price: number; nameEn?: string }>;
      
      return {
        orderId: order.id,
        orderDate: order.createdAt,
        customerId: order.customerId,
        customerEmail: customer?.email || 'Unknown',
        customerName: customer?.name || 'Unknown',
        items: Array.isArray(orderItems) ? orderItems.map(item => ({
          productId: item.id,
          productName: item.nameEn || productMap.get(item.id)?.nameEn || 'Unknown Product',
          quantity: item.quantity || 1,
          price: item.price || 0
        })) : [],
        total: order.total,
        status: order.status || 'pending'
      };
    });
  }
}

export const storage = new DatabaseStorage();
