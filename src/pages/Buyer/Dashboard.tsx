import React from 'react';
import { ShoppingCart, TrendingUp, FileText, Clock } from 'lucide-react';

const BuyerDashboard: React.FC = () => {
    const kpis = [
        { title: "Active Bids", value: "12", icon: ShoppingCart },
        { title: "Contracts Signed", value: "8", icon: FileText },
        { title: "Total Purchases", value: "₹2,45,000", icon: TrendingUp },
        { title: "Pending Deliveries", value: "3", icon: Clock }
    ];

    const recentActivity = [
        { action: 'Bid placed on Onion batch', time: '2 hours ago', status: 'pending' },
        { action: 'Contract signed with Rajesh Kumar', time: '1 day ago', status: 'completed' },
        { action: 'Delivery received - Potato 75 Quintals', time: '2 days ago', status: 'completed' },
        { action: 'Bid rejected - Wheat batch', time: '3 days ago', status: 'rejected' }
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Buyer Dashboard</h1>
                <p className="text-gray-600">Manage your commodity purchases and contracts</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpis.map((kpi, index) => {
                    const Icon = kpi.icon;
                    return (
                        <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <div className="flex items-center">
                                <Icon className="w-8 h-8 text-primary-600" />
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                                    <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Market Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Market Prices Today</h2>
                    <div className="space-y-3">
                        {[
                            { commodity: 'Onion', price: 1450, change: '+2.5%', trend: 'up' },
                            { commodity: 'Potato', price: 1200, change: '-1.2%', trend: 'down' },
                            { commodity: 'Wheat', price: 2100, change: '+0.8%', trend: 'up' },
                            { commodity: 'Rice', price: 2800, change: '+1.5%', trend: 'up' }
                        ].map((item, index) => (
                            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                                <div>
                                    <p className="font-medium text-gray-900">{item.commodity}</p>
                                    <p className="text-sm text-gray-600">₹{item.price}/Quintal</p>
                                </div>
                                <span className={`text-sm font-medium ${item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {item.change}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
                    <div className="space-y-3">
                        {recentActivity.map((activity, index) => (
                            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                                    <p className="text-xs text-gray-500">{activity.time}</p>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full ${activity.status === 'completed' ? 'bg-green-100 text-green-700' :
                                        activity.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                    }`}>
                                    {activity.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="bg-primary-600 text-white px-4 py-3 rounded-lg hover:bg-primary-700 transition-colors">
                        Browse New Inventory
                    </button>
                    <button className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors">
                        Create New Bid
                    </button>
                    <button className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        View Active Contracts
                    </button>
                </div>
            </div>

            {/* Upcoming Deliveries */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deliveries</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Contract ID</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Commodity</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Expected Date</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {[
                                { id: 'CNT001', commodity: 'Onion', quantity: 50, date: '2024-02-18', status: 'In Transit' },
                                { id: 'CNT002', commodity: 'Potato', quantity: 75, date: '2024-02-20', status: 'Preparing' },
                                { id: 'CNT003', commodity: 'Wheat', quantity: 100, date: '2024-02-22', status: 'Scheduled' }
                            ].map((delivery, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{delivery.id}</td>
                                    <td className="px-4 py-3 text-sm text-gray-900">{delivery.commodity}</td>
                                    <td className="px-4 py-3 text-sm text-gray-900">{delivery.quantity} Quintals</td>
                                    <td className="px-4 py-3 text-sm text-gray-900">
                                        {new Date(delivery.date).toLocaleDateString('en-IN')}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${delivery.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                                                delivery.status === 'Preparing' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-gray-100 text-gray-800'
                                            }`}>
                                            {delivery.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default BuyerDashboard;