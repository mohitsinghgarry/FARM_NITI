import React, { useState, useEffect } from 'react';
import { mockApi } from '../../services/mockApi';
import { KPICard as KPICardType } from '../../types';
import KPICard from '../../components/UI/KPICard';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { Warehouse, TrendingUp, Package, AlertTriangle } from 'lucide-react';

const WarehouseDashboard: React.FC = () => {
    const [kpis, setKpis] = useState<KPICardType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const kpiData = await mockApi.getWarehouseKPIs();
                setKpis(kpiData);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <LoadingSpinner />;

    const utilizationPercentage = 62; // (6200/10000) * 100

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Warehouse Dashboard</h1>
                <p className="text-gray-600">Monitor storage capacity and operations</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {kpis.map((kpi, index) => (
                    <KPICard key={index} kpi={kpi} />
                ))}
            </div>

            {/* Capacity Utilization */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Warehouse className="w-5 h-5 mr-2" />
                    Storage Capacity Utilization
                </h2>

                <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Used: 6,200 Quintals</span>
                        <span>Available: 3,800 Quintals</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                        <div
                            className="bg-primary-600 h-4 rounded-full transition-all duration-300"
                            style={{ width: `${utilizationPercentage}%` }}
                        ></div>
                    </div>
                    <div className="text-center mt-2">
                        <span className="text-lg font-semibold text-gray-900">{utilizationPercentage}% Utilized</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                        <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <p className="text-sm text-green-700">Optimal Utilization</p>
                        <p className="text-xs text-green-600">Good capacity management</p>
                    </div>

                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm text-blue-700">Active Batches</p>
                        <p className="text-lg font-bold text-blue-800">24</p>
                    </div>

                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                        <AlertTriangle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                        <p className="text-sm text-yellow-700">Maintenance Due</p>
                        <p className="text-xs text-yellow-600">2 storage units</p>
                    </div>
                </div>
            </div>

            {/* Recent Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Arrivals</h3>
                    <div className="space-y-3">
                        {[
                            { farmer: 'Rajesh Kumar', commodity: 'Onion', quantity: 80, time: '2 hours ago' },
                            { farmer: 'Priya Sharma', commodity: 'Potato', quantity: 60, time: '4 hours ago' },
                            { farmer: 'Amit Patel', commodity: 'Wheat', quantity: 120, time: '6 hours ago' },
                        ].map((arrival, index) => (
                            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                                <div>
                                    <p className="font-medium text-gray-900">{arrival.farmer}</p>
                                    <p className="text-sm text-gray-600">{arrival.commodity} - {arrival.quantity} Quintals</p>
                                </div>
                                <span className="text-xs text-gray-500">{arrival.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Dispatches</h3>
                    <div className="space-y-3">
                        {[
                            { buyer: 'ABC Foods Ltd', commodity: 'Onion', quantity: 50, deadline: 'Today' },
                            { buyer: 'XYZ Traders', commodity: 'Potato', quantity: 75, deadline: 'Tomorrow' },
                            { buyer: 'Fresh Market Co', commodity: 'Wheat', quantity: 25, deadline: '2 days' },
                        ].map((dispatch, index) => (
                            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                                <div>
                                    <p className="font-medium text-gray-900">{dispatch.buyer}</p>
                                    <p className="text-sm text-gray-600">{dispatch.commodity} - {dispatch.quantity} Quintals</p>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full ${dispatch.deadline === 'Today' ? 'bg-red-100 text-red-700' :
                                        dispatch.deadline === 'Tomorrow' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-green-100 text-green-700'
                                    }`}>
                                    {dispatch.deadline}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WarehouseDashboard;