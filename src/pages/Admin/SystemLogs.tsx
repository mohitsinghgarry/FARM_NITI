import React, { useState } from 'react';
import { FileSearch, Download, RefreshCw, AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

interface LogEntry {
    id: string;
    timestamp: string;
    level: 'info' | 'warning' | 'error' | 'success';
    category: string;
    message: string;
    user?: string;
    ip?: string;
}

const SystemLogs: React.FC = () => {
    const [logs] = useState<LogEntry[]>([
        {
            id: 'LOG001',
            timestamp: '2024-02-16 14:30:25',
            level: 'info',
            category: 'Authentication',
            message: 'User login successful',
            user: 'farmer@test.com',
            ip: '192.168.1.100'
        },
        {
            id: 'LOG002',
            timestamp: '2024-02-16 14:28:15',
            level: 'success',
            category: 'Transaction',
            message: 'Storage receipt generated successfully',
            user: 'warehouse@test.com',
            ip: '192.168.1.101'
        },
        {
            id: 'LOG003',
            timestamp: '2024-02-16 14:25:10',
            level: 'warning',
            category: 'System',
            message: 'High storage utilization detected (85%)',
            ip: 'system'
        },
        {
            id: 'LOG004',
            timestamp: '2024-02-16 14:20:05',
            level: 'error',
            category: 'Payment',
            message: 'Payment gateway timeout',
            user: 'buyer@test.com',
            ip: '192.168.1.102'
        },
        {
            id: 'LOG005',
            timestamp: '2024-02-16 14:15:30',
            level: 'info',
            category: 'Warehouse',
            message: 'New warehouse application submitted',
            user: 'newwarehouse@test.com',
            ip: '192.168.1.103'
        },
        {
            id: 'LOG006',
            timestamp: '2024-02-16 14:10:45',
            level: 'success',
            category: 'Bid',
            message: 'Bid accepted and contract created',
            user: 'farmer@test.com',
            ip: '192.168.1.100'
        },
        {
            id: 'LOG007',
            timestamp: '2024-02-16 14:05:20',
            level: 'warning',
            category: 'Security',
            message: 'Multiple failed login attempts detected',
            ip: '192.168.1.200'
        },
        {
            id: 'LOG008',
            timestamp: '2024-02-16 14:00:15',
            level: 'info',
            category: 'System',
            message: 'Daily backup completed successfully',
            ip: 'system'
        }
    ]);

    const [filterLevel, setFilterLevel] = useState('');
    const [filterCategory, setFilterCategory] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredLogs = logs.filter(log => {
        const matchesLevel = filterLevel === '' || log.level === filterLevel;
        const matchesCategory = filterCategory === '' || log.category === filterCategory;
        const matchesSearch = searchTerm === '' ||
            log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (log.user && log.user.toLowerCase().includes(searchTerm.toLowerCase()));
        return matchesLevel && matchesCategory && matchesSearch;
    });

    const getLevelIcon = (level: string) => {
        switch (level) {
            case 'info':
                return <Info className="w-4 h-4 text-blue-500" />;
            case 'warning':
                return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
            case 'error':
                return <XCircle className="w-4 h-4 text-red-500" />;
            case 'success':
                return <CheckCircle className="w-4 h-4 text-green-500" />;
            default:
                return <Info className="w-4 h-4 text-gray-500" />;
        }
    };

    const getLevelColor = (level: string) => {
        switch (level) {
            case 'info':
                return 'bg-blue-100 text-blue-800';
            case 'warning':
                return 'bg-yellow-100 text-yellow-800';
            case 'error':
                return 'bg-red-100 text-red-800';
            case 'success':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const handleExportLogs = () => {
        alert('Exporting logs to CSV...');
    };

    const handleRefreshLogs = () => {
        alert('Refreshing logs...');
    };

    const logCounts = {
        total: logs.length,
        info: logs.filter(log => log.level === 'info').length,
        warning: logs.filter(log => log.level === 'warning').length,
        error: logs.filter(log => log.level === 'error').length,
        success: logs.filter(log => log.level === 'success').length
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <FileSearch className="w-6 h-6 mr-2" />
                    System Logs
                </h1>
                <p className="text-gray-600">Monitor system activities and troubleshoot issues</p>
            </div>

            {/* Log Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <FileSearch className="w-8 h-8 text-gray-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Logs</p>
                            <p className="text-2xl font-bold text-gray-900">{logCounts.total}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <Info className="w-8 h-8 text-blue-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Info</p>
                            <p className="text-2xl font-bold text-gray-900">{logCounts.info}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Success</p>
                            <p className="text-2xl font-bold text-gray-900">{logCounts.success}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <AlertTriangle className="w-8 h-8 text-yellow-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Warnings</p>
                            <p className="text-2xl font-bold text-gray-900">{logCounts.warning}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <XCircle className="w-8 h-8 text-red-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Errors</p>
                            <p className="text-2xl font-bold text-gray-900">{logCounts.error}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters and Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search logs..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            />
                        </div>

                        <select
                            value={filterLevel}
                            onChange={(e) => setFilterLevel(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                            <option value="">All Levels</option>
                            <option value="info">Info</option>
                            <option value="success">Success</option>
                            <option value="warning">Warning</option>
                            <option value="error">Error</option>
                        </select>

                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                            <option value="">All Categories</option>
                            <option value="Authentication">Authentication</option>
                            <option value="Transaction">Transaction</option>
                            <option value="System">System</option>
                            <option value="Payment">Payment</option>
                            <option value="Warehouse">Warehouse</option>
                            <option value="Bid">Bid</option>
                            <option value="Security">Security</option>
                        </select>
                    </div>

                    <div className="flex space-x-2">
                        <button
                            onClick={handleRefreshLogs}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                        >
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Refresh
                        </button>
                        <button
                            onClick={handleExportLogs}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Export
                        </button>
                    </div>
                </div>
            </div>

            {/* Logs Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">System Activity Logs</h2>
                    <p className="text-sm text-gray-600">Showing {filteredLogs.length} of {logs.length} log entries</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Timestamp
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Level
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Category
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Message
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    User
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    IP Address
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredLogs.map((log) => (
                                <tr key={log.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                                        {log.timestamp}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {getLevelIcon(log.level)}
                                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(log.level)}`}>
                                                {log.level.toUpperCase()}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {log.category}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900">
                                        {log.message}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {log.user || '-'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                                        {log.ip}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* System Health Alert */}
            {logCounts.error > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center">
                        <AlertTriangle className="w-6 h-6 text-red-500 mr-3" />
                        <div>
                            <h3 className="text-lg font-semibold text-red-800">System Health Alert</h3>
                            <p className="text-red-700">
                                {logCounts.error} error(s) detected in recent logs. Please review and take necessary action.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SystemLogs;