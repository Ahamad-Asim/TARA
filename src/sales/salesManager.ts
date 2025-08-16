class SalesManager {
    private salesData: Array<{ id: number; amount: number; date: string }> = [];

    recordSale(id: number, amount: number, date: string): void {
        this.salesData.push({ id, amount, date });
    }

    getSalesReport(): Array<{ id: number; amount: number; date: string }> {
        return this.salesData;
    }

    analyzeTrends(): { totalSales: number; averageSale: number } {
        const totalSales = this.salesData.reduce((acc, sale) => acc + sale.amount, 0);
        const averageSale = totalSales / (this.salesData.length || 1);
        return { totalSales, averageSale };
    }
}

export default SalesManager;