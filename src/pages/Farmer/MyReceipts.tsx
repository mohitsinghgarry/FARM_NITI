import React, { useState, useEffect } from 'react';
import { mockApi } from '../../services/mockApi';
import { InventoryBatch } from '../../types';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { Receipt, Download, Eye, Hash } from 'lucide-react';

const MyReceipts: React.FC = () => {
    const [receipts, setReceipts] = useState<InventoryBatch[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReceipts = async () => {
            try {
                const data = await mockApi.getInventoryBatches();
                setReceipts(data);
            } catch (error) {
                console.error('Error fetching receipts:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchReceipts();
    }, []);

    const handleDownloadReceipt = (batchId: string) => {
        // Simulate receipt download
        alert(`Downloading receipt for ${batchId}`);
    };

    const handleViewDetails = (batchId: string) => {
        // Simulate viewing receipt details
        alert(`Viewing details for ${batchId}`);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <Receipt className="w-6 h-6 mr-2" />
                    My Receipts
                </h1>
                <p className="text-gray-600">Digital receipts for all your stored commodities</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Storage Receipts</h2>
                    <p className="text-sm text-gray-600">All receipts are blockchain-verified for authenticity</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Receipt ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Commodity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quantity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Warehouse
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Storage Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Token Hash
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {receipts.map((receipt) => (
                                <tr key={receipt.batch_id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {receipt.batch_id}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                                                <span className="text-xs font-medium text-primary-700">
                                                    {receipt.commodity.charAt(0)}
                                                </span>
                                            </div>
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">{receipt.commodity}</div>
                                                <div className="text-sm text-gray-500">Grade {receipt.grade}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {receipt.quantity} Quintals
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {receipt.warehouse}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {new Date(receipt.storage_date).toLocaleDateString('en-IN')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <div className="flex items-center">
                                            <Hash className="w-4 h-4 text-gray-400 mr-1" />
                                            <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                                                {receipt.token_hash}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleViewDetails(receipt.batch_id)}
                                                className="text-primary-600 hover:text-primary-900 flex items-center"
                                            >
                                                <Eye className="w-4 h-4 mr-1" />
                                                View
                                            </button>
                                            <button
                                                onClick={() => handleDownloadReceipt(receipt.batch_id)}
                                                className="text-green-600 hover:text-green-900 flex items-center"
                                            >
                                                <Download className="w-4 h-4 mr-1" />
                                                Download
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Receipt Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Receipts</h3>
                    <p className="text-3xl font-bold text-primary-600">{receipts.length}</p>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Quantity</h3>
                    <p className="text-3xl font-bold text-primary-600">
                        {receipts.reduce((sum, receipt) => sum + receipt.quantity, 0)} Quintals
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Active Storage</h3>
                    <p className="text-3xl font-bold text-green-600">{receipts.length}</p>
                    <p className="text-sm text-gray-600">All receipts active</p>
                </div>
            </div>
        </div>
    );
};

export default MyReceipts;