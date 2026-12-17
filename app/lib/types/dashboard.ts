export interface DashboardCardsStats {
    totalUsers: number;
    activeUsers: number;
    totalProducts: number;
    totalStock: number;
    lowStockCount: number;
    inventoryValue: number;
}

export interface CategoryChartItem {
    name: string;
    stock: number;
    products: number;
}

export interface LatestProductItem {
    id: string;
    title: string;
    price: number;
    stock: number;
    img: string;
    createdByUsername: string;
    createdAt: string;
}