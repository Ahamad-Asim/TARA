import React from 'react';
import { SalesManager } from '../sales/salesManager';
import { PerformanceOptimizer } from '../marketing/performanceOptimizer';
import { SKUManager } from '../inventory/skuManager';

const salesManager = new SalesManager();
const performanceOptimizer = new PerformanceOptimizer();
const skuManager = new SKUManager();

const ManagerDashboard: React.FC = () => {
    const [salesData, setSalesData] = React.useState([]);
    const [marketingData, setMarketingData] = React.useState([]);
    const [inventoryData, setInventoryData] = React.useState([]);

    React.useEffect(() => {
        const fetchSalesData = async () => {
            const report = await salesManager.getSalesReport();
            setSalesData(report);
        };

        const fetchMarketingData = async () => {
            const data = await performanceOptimizer.optimizeAds();
            setMarketingData(data);
        };

        const fetchInventoryData = async () => {
            const inventoryStatus = await skuManager.getInventoryStatus();
            setInventoryData(inventoryStatus);
        };

        fetchSalesData();
        fetchMarketingData();
        fetchInventoryData();
    }, []);

    return (
        <div>
            <h1>Manager Dashboard</h1>
            <section>
                <h2>Sales Performance</h2>
                <pre>{JSON.stringify(salesData, null, 2)}</pre>
            </section>
            <section>
                <h2>Marketing Performance</h2>
                <pre>{JSON.stringify(marketingData, null, 2)}</pre>
            </section>
            <section>
                <h2>Inventory Status</h2>
                <pre>{JSON.stringify(inventoryData, null, 2)}</pre>
            </section>
        </div>
    );
};

export default ManagerDashboard;