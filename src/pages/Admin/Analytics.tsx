import React from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3, TrendingUp, PieChart as PieChartIcon, Activity } from 'lucide-react';

const Analytics: React.FC = () => {
    // Mock data for charts
    const storageOverTime = [
        { month: 'Jan', storage: 45000, transactions: 320 },
        { month: 'Feb', storage: 52000, transactions: 380 },
        { month: 'Mar', storage: 58000, transactions: 420 },
        { month: 'Apr', storage: 65000, transactions: 480 },
        { month: 'May', storage: 72000, transactions: 520 },
        { month: 'Jun', storage: 78000, transactions: 580 }
    ];

    const priceData = [
        { commodity: 'Onion', jan: 1200, feb: 1350, mar: 1450, apr: 1520, may: 1480, jun: 1450 },
        { commodity: 'Potato', jan: 1000, feb: 1100, mar: 1200, apr: 1250, may: 1200, jun: 1180 },
        { commodity: 'Wheat', jan: 1800, feb: 1900, mar: 2000, apr: 2100, may: 2050, jun: 2100 },
        { commodity: 'Rice', jan: 2500, feb: 2600, mar: 2700, apr: 2800, may: 2750, jun: 2800 }
    ];

    const loanData = [
        { month: 'Jan', amount: 2500000 },
        { month: 'Feb', amount: 3200000 },
        { month: 'Mar', amount: 4100000 },
        { month: 'Apr', amount: 3800000 },
        { month: 'May', amount: 4500000 },
        { month: 'Jun', amount: 5200000 }
    ];

    const commodityDistribution = [
        { name: 'Onion', value: 35, color: '#22c55e' },
        { name: 'Potato', value: 25, color: '#3b82f6' },
        { name: 'Wheat', value: 20, color: '#f59e0b' },
        { name: 'Rice', value: 15, color: '#ef4444' },
        { name: 'Others', value: 5, color: '#8b5cf6' }
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <BarChart3 className="w-6 h-6 mr-2" />
                    Analytics
                </h1>
                <p className="text-gray-600">Platform insights and performance metrics</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <TrendingUp className="w-8 h-8 text-green-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Storage</p>
                            <p className="text-2xl font-bold text-gray-900">78K</p>
                            <p className="text-xs text-green-600">+12% from last month</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <Activity className="w-8 h-8 text-blue-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Monthly Transactions</p>
                            <p className="text-2xl font-bold text-gray-900">580</p>
                            <p className="text-xs text-blue-600">+8% from last month</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                            <span className="text-yellow-600 font-bold">₹</span>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Loan Volume</p>
                            <p className="text-2xl font-bold text-gray-900">₹52L</p>
                            <p className="text-xs text-yellow-600">+15% from last month</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <PieChartIcon className="w-8 h-8 text-purple-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Platform Revenue</p>
                            <p className="text-2xl font-bold text-gray-900">₹8.5L</p>
                            <p className="text-xs text-purple-600">+20% from last month</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Storage Over Time */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Total Storage Over Time</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={storageOverTime}>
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
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Transaction Trend</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={storageOverTime}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip formatter={(value) => [`${value}`, 'Transactions']} />
                                <Line type="monotone" dataKey="transactions" stroke="#3b82f6" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Commodity Distribution */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Commodity Distribution</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={commodityDistribution}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {commodityDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Loan Disbursement */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Loan Disbursement Volume</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={loanData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip formatter={(value) => [`₹${typeof value === 'number' ? (value / 100000).toFixed(1) : '0'}L`, 'Amount']} />
                                <Bar dataKey="amount" fill="#f59e0b" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Price Trends Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Price Trend Analysis</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Commodity</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Jan</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Feb</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Mar</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Apr</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">May</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Jun</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {priceData.map((item, index) => {
                                const trend = item.jun > item.jan ? 'up' : 'down';
                                const change = ((item.jun - item.jan) / item.jan * 100).toFixed(1);
                                return (
                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium text-gray-900">{item.commodity}</td>
                                        <td className="px-4 py-3 text-gray-900">₹{item.jan}</td>
                                        <td className="px-4 py-3 text-gray-900">₹{item.feb}</td>
                                        <td className="px-4 py-3 text-gray-900">₹{item.mar}</td>
                                        <td className="px-4 py-3 text-gray-900">₹{item.apr}</td>
                                        <td className="px-4 py-3 text-gray-900">₹{item.may}</td>
                                        <td className="px-4 py-3 text-gray-900">₹{item.jun}</td>
                                        <td className="px-4 py-3">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {trend === 'up' ? '↑' : '↓'} {Math.abs(parseFloat(change))}%
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Insights */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Key Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-700">
                    <div>
                        <h4 className="font-medium mb-2">Growth Trends:</h4>
                        <ul className="space-y-1">
                            <li>• Storage volume up 12% month-over-month</li>
                            <li>• Transaction count increased by 8%</li>
                            <li>• New user registrations up 15%</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">Market Dynamics:</h4>
                        <ul className="space-y-1">
                            <li>• Onion prices showing volatility</li>
                            <li>• Wheat maintaining steady growth</li>
                            <li>• Seasonal patterns emerging in potato</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">Opportunities:</h4>
                        <ul className="space-y-1">
                            <li>• Expand warehouse network in high-demand areas</li>
                            <li>• Introduce new commodity categories</li>
                            <li>• Enhance loan products for farmers</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;