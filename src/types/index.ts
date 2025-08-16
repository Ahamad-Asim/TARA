export interface SalesData {
    id: string;
    productId: string;
    quantity: number;
    totalPrice: number;
    date: Date;
}

export interface MarketingData {
    adId: string;
    impressions: number;
    clicks: number;
    conversions: number;
    spend: number;
    date: Date;
}

export interface SKUData {
    sku: string;
    name: string;
    quantity: number;
    price: number;
    category: string;
}