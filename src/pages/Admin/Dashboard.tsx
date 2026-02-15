import React, { useState, useEffect } from 'react';
import { mockApi } from '../../services/mockApi';
import { KPICard as KPICardType } from '../../types';
import KPICard from '../../components/UI/KPICard';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Building, TrendingUp, Activity } from 'lucide-react';

const AdminDashboard: React.FC = () => {
    const [kpis, setKpis] = useState<KPICardType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const kpiData = await mockApi.getAdminKPIs();
                setKpis(kpiData);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Mock data for charts
    const storageData = [
        { month: 'Jan', storage: 4000 },
        { month: 'Feb', storage: 4500 },
        { month: 'Mar', storage: 5200 },
        { month: 'Apr', storage: 5800 },
        { month: 'May', storage: 6200 },
        { month: 'Jun', storage: 6800 }
    ];

    const transactionData = [
        { month: 'Jan', transactions: 320 },
        { month: 'Feb', transactions: 380 },
        { month: 'Mar', transactions: 420 },
        { month: 'Apr', transactions: 480 },
        { month: 'May', transactions: 520 },
        { month: 'Jun', transactions: 580 }
    ];

    if (loading) return <LoadingSpinner />;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600">System overview and platform analytics</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {kpis.map((kpi, index) => (
                    <KPICard key={index} kpi={kpi} />
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Storage Over Time */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2" />
                        Total Storage Over Time
                    </h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={storageData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip formatter={(value) => [`${value} Quintals`, 'Storage']} />
                                <Bar dataKey="storage" fill="#22c55e" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Transaction Trend */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Activity className="w-5 h-5 mr-2" />
                        Transaction Trend
                    </h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={transactionData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip formatter={(value) => [`${value}`, 'Transactions']} />
                                <Line type="monotone" dataKey="transactions" stroke="#3b82f6" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* System Status */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Users className="w-5 h-5 mr-2" />
                        User Distribution
                    </h3>
                    <div className="space-y-3">
                        {[
                            { role: 'Farmers', count: 1250, percentage: 65 },
                            { role: 'Buyers', count: 420, percentage: 22 },
                            { role: 'Warehouses', count: 34, percentage: 2 },
                            { role: 'Admins', count: 8, percentage: 1 }
                        ].map((item, index) => (
                            <div key={index}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600">{item.role}</span>
                                    <span className="font-medium">{item.count}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-primary-600 h-2 rounded-full"
                                        style={{ width: `${item.percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Building className="w-5 h-5 mr-2" />
                        Warehouse Status
                    </h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Active Warehouses</span>
                            <span className="font-semibold text-green-600">32</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Pending Approval</span>
                            <span className="font-semibold text-yellow-600">2</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total Capacity</span>
                            <span className="font-semibold text-gray-900">340,000 Quintals</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Utilization Rate</span>
                            <span className="font-semibold text-blue-600">68%</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
                    <div className="space-y-3">
                        {[
                            { activity: 'New warehouse registered', time: '2 hours ago', type: 'success' },
                            { activity: 'System maintenance completed', time: '1 day ago', type: 'info' },
                            { activity: 'User verification batch processed', time: '2 days ago', type: 'success' },
                            { activity: 'Price data updated', time: '3 days ago', type: 'info' }
                        ].map((item, index) => (
                            <div key={index} className="flex items-start space-x-3">
                                <div className={`w-2 h-2 rounded-full mt-2 ${item.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                                    }`}></div>
                                <div className="flex-1">
                                    <p className="text-sm text-gray-900">{item.activity}</p>
                                    <p className="text-xs text-gray-500">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* System Health */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">System Health</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <span className="text-2xl font-bold text-green-600">99%</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900">Uptime</p>
                        <p className="text-xs text-gray-500">Last 30 days</p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <span className="text-2xl font-bold text-blue-600">1.2s</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900">Avg Response</p>
                        <p className="text-xs text-gray-500">API calls</p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <span className="text-2xl font-bold text-yellow-600">2.1GB</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900">Storage Used</p>
                        <p className="text-xs text-gray-500">Database</p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <span className="text-2xl font-bold text-purple-600">15K</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900">API Calls</p>
                        <p className="text-xs text-gray-500">Today</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;