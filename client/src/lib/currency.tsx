import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export interface CurrencyInfo {
  code: string;
  nameEn: string;
  nameAr: string;
  symbol: string;
  rate: number;
}

export const currencies: CurrencyInfo[] = [
  { code: "USD", nameEn: "US Dollar", nameAr: "دولار أمريكي", symbol: "$", rate: 1 },
  { code: "SAR", nameEn: "Saudi Riyal", nameAr: "ريال سعودي", symbol: "﷼", rate: 3.75 },
  { code: "AED", nameEn: "UAE Dirham", nameAr: "درهم إماراتي", symbol: "د.إ", rate: 3.67 },
  { code: "KWD", nameEn: "Kuwaiti Dinar", nameAr: "دينار كويتي", symbol: "د.ك", rate: 0.31 },
  { code: "BHD", nameEn: "Bahraini Dinar", nameAr: "دينار بحريني", symbol: "د.ب", rate: 0.38 },
  { code: "QAR", nameEn: "Qatari Riyal", nameAr: "ريال قطري", symbol: "ر.ق", rate: 3.64 },
  { code: "OMR", nameEn: "Omani Rial", nameAr: "ريال عماني", symbol: "ر.ع", rate: 0.38 },
  { code: "EGP", nameEn: "Egyptian Pound", nameAr: "جنيه مصري", symbol: "ج.م", rate: 30.90 },
  { code: "JOD", nameEn: "Jordanian Dinar", nameAr: "دينار أردني", symbol: "د.أ", rate: 0.71 },
  { code: "LBP", nameEn: "Lebanese Pound", nameAr: "ليرة لبنانية", symbol: "ل.ل", rate: 89500 },
  { code: "EUR", nameEn: "Euro", nameAr: "يورو", symbol: "€", rate: 0.92 },
  { code: "GBP", nameEn: "British Pound", nameAr: "جنيه إسترليني", symbol: "£", rate: 0.79 },
];

interface CurrencyContextType {
  currency: CurrencyInfo;
  setCurrency: (code: string) => void;
  convertPrice: (priceUSD: number) => number;
  formatPrice: (priceUSD: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyInfo>(() => {
    if (typeof window !== "undefined") {
      const savedCode = localStorage.getItem("currency");
      const found = currencies.find(c => c.code === savedCode);
      return found || currencies[0];
    }
    return currencies[0];
  });

  useEffect(() => {
    localStorage.setItem("currency", currency.code);
  }, [currency]);

  const setCurrency = (code: string) => {
    const found = currencies.find(c => c.code === code);
    if (found) {
      setCurrencyState(found);
    }
  };

  const convertPrice = (priceUSD: number): number => {
    return priceUSD * currency.rate;
  };

  const formatPrice = (priceUSD: number): string => {
    const converted = convertPrice(priceUSD);
    return `${currency.symbol}${converted.toFixed(2)}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, convertPrice, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
