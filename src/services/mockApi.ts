import { PriceForecast, InventoryBatch, Bid, StorageRequest, KPICard } from '../types';

export const mockApi = {
    // Price Forecast Data
    getPriceForecast: (): Promise<PriceForecast> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    historical_price: [1400, 1380, 1420, 1450, 1480],
                    predicted_price: [1500, 1520, 1550, 1580, 1620],
                    confidence_upper: [1550, 1580, 1600, 1650, 1700],
                    confidence_lower: [1450, 1480, 1500, 1520, 1550],
                    recommendation: 'HOLD'
                });
            }, 500);
        });
    },

    // Farmer KPIs
    getFarmerKPIs: (): Promise<KPICard[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { title: "Stored Quantity", value: "120 Quintals" },
                    { title: "Current Market Price (Onion)", value: "₹1,450 / Quintal" },
                    { title: "Predicted Price (30 Days)", value: "₹1,620 / Quintal" },
                    { title: "Potential Profit", value: "₹20,400" }
                ]);
            }, 300);
        });
    },

    // Warehouse KPIs
    getWarehouseKPIs: (): Promise<KPICard[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { title: "Total Capacity", value: "10,000 Quintals" },
                    { title: "Used Capacity", value: "6,200 Quintals" },
                    { title: "Available Space", value: "3,800 Quintals" }
                ]);
            }, 300);
        });
    },

    // Admin KPIs
    getAdminKPIs: (): Promise<KPICard[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { title: "Total Farmers", value: "1,250" },
                    { title: "Total Warehouses", value: "34" },
                    { title: "Total Transactions", value: "4,820" }
                ]);
            }, 300);
        });
    },

    // Inventory Batches
    getInventoryBatches: (): Promise<InventoryBatch[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        batch_id: "BATCH123",
                        commodity: "Onion",
                        quantity: 50,
                        grade: "A",
                        warehouse: "AgriStore Nashik",
                        storage_date: "2024-01-15",
                        token_hash: "0xA7F9D23H91"
                    },
                    {
                        batch_id: "BATCH124",
                        commodity: "Potato",
                        quantity: 75,
                        grade: "B",
                        warehouse: "FarmStore Mumbai",
                        storage_date: "2024-01-20",
                        token_hash: "0xB8G0E34I02"
                    },
                    {
                        batch_id: "BATCH125",
                        commodity: "Wheat",
                        quantity: 100,
                        grade: "A",
                        warehouse: "GrainHub Delhi",
                        storage_date: "2024-01-25",
                        token_hash: "0xC9H1F45J13"
                    }
                ]);
            }, 400);
        });
    },

    // Marketplace Bids
    getMarketplaceBids: (): Promise<Bid[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: "BID001",
                        buyer_name: "ABC Foods Ltd",
                        offered_price: 1500,
                        quantity: 50,
                        contract_duration: "30 Days"
                    },
                    {
                        id: "BID002",
                        buyer_name: "XYZ Traders",
                        offered_price: 1480,
                        quantity: 75,
                        contract_duration: "45 Days"
                    },
                    {
                        id: "BID003",
                        buyer_name: "Fresh Market Co",
                        offered_price: 1520,
                        quantity: 25,
                        contract_duration: "15 Days"
                    }
                ]);
            }, 400);
        });
    },

    // Storage Requests
    getStorageRequests: (): Promise<StorageRequest[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: "REQ001",
                        farmer_name: "Rajesh Kumar",
                        commodity: "Onion",
                        quantity: 80,
                        status: "pending"
                    },
                    {
                        id: "REQ002",
                        farmer_name: "Priya Sharma",
                        commodity: "Potato",
                        quantity: 60,
                        status: "pending"
                    },
                    {
                        id: "REQ003",
                        farmer_name: "Amit Patel",
                        commodity: "Wheat",
                        quantity: 120,
                        status: "approved"
                    }
                ]);
            }, 400);
        });
    },

    // Browse Inventory for Buyers
    getBrowseInventory: (): Promise<any[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: "INV001",
                        commodity: "Onion",
                        quantity: 150,
                        warehouse: "AgriStore Nashik",
                        current_price: 1450,
                        grade: "A"
                    },
                    {
                        id: "INV002",
                        commodity: "Potato",
                        quantity: 200,
                        warehouse: "FarmStore Mumbai",
                        current_price: 1200,
                        grade: "B"
                    },
                    {
                        id: "INV003",
                        commodity: "Wheat",
                        quantity: 300,
                        warehouse: "GrainHub Delhi",
                        current_price: 2100,
                        grade: "A"
                    }
                ]);
            }, 400);
        });
    }
};