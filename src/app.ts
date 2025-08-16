import express from 'express';
import bodyParser from 'body-parser';
import { Assistant } from './ai/assistant';
import { SalesManager } from './sales/salesManager';
import { PerformanceOptimizer } from './marketing/performanceOptimizer';
import { SKUManager } from './inventory/skuManager';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

const assistant = new Assistant();
const salesManager = new SalesManager();
const performanceOptimizer = new PerformanceOptimizer();
const skuManager = new SKUManager();

app.get('/', (req, res) => {
    res.send('Welcome to the AI E-commerce Assistant!');
});

// Additional routes can be defined here for sales, marketing, and inventory management

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    assistant.startAssistant();
});