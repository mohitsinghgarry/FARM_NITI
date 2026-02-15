import React, { useState } from 'react';
import { FileText, CheckCircle, Clock, AlertCircle, Download, Eye } from 'lucide-react';

interface Contract {
    id: string;
    farmer: string;
    commodity: string;
    quantity: number;
    price: number;
    contractDate: string;
    deliveryDate: string;
    status: 'active' | 'completed' | 'pending' | 'cancelled';
    paymentStatus: 'paid' | 'pending' | 'partial';
}

const Contracts: React.FC = () => {
    const [contracts] = useState<Contract[]>([
        {
            id: 'CNT001',
            farmer: 'Rajesh Kumar',
            commodity: 'Onion',
            quantity: 50,
            price: 1500,
            contractDate: '2024-02-10',
            deliveryDate: '2024-02-18',
            status: 'active',
            paymentStatus: 'partial'
        },
        {
            id: 'CNT002',
            farmer: 'Priya Sharma',
            commodity: 'Potato',
            quantity: 75,
            price: 1200,
            contractDate: '2024-02-08',
            deliveryDate: '2024-02-20',
            status: 'active',
            paymentStatus: 'paid'
        },
        {
            id: 'CNT003',
            farmer: 'Amit Patel',
            commodity: 'Wheat',
            quantity: 100,
            price: 2100,
            contractDate: '2024-02-05',
            deliveryDate: '2024-02-15',
            status: 'completed',
            paymentStatus: 'paid'
        },
        {
            id: 'CNT004',
            farmer: 'Sunita Devi',
            commodity: 'Rice',
            quantity: 80,
            price: 2800,
            contractDate: '2024-02-12',
            deliveryDate: '2024-02-25',
            status: 'pending',
            paymentStatus: 'pending'
        }
    ]);

    const handleViewContract = (contractId: string) => {
        alert(`Viewing contract details for ${contractId}`);
    };

    const handleDownloadContract = (contractId: string) => {
        alert(`Downloading contract ${contractId}`);
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'active':
                return <Clock className="w-5 h-5 text-blue-500" />;
            case 'completed':
                return <CheckCircle className="w-5 h-5 text-green-500" />;
            case 'pending':
                return <AlertCircle className="w-5 h-5 text-yellow-500" />;
            case 'cancelled':
                return <AlertCircle className="w-5 h-5 text-red-500" />;
            default:
                return <Clock className="w-5 h-5 text-gray-500" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return 'bg-blue-100 text-blue-800';
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getPaymentStatusColor = (status: string) => {
        switch (status) {
            case 'paid':
                return 'bg-green-100 text-green-800';
            case 'partial':
                return 'bg-yellow-100 text-yellow-800';
            case 'pending':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const activeContracts = contracts.filter(c => c.status === 'active').length;
    const completedContracts = contracts.filter(c => c.status === 'completed').length;
    const totalValue = contracts.reduce((sum, contract) => sum + (contract.price * contract.quantity), 0);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <FileText className="w-6 h-6 mr-2" />
                    Contracts
                </h1>
                <p className="text-gray-600">Manage your commodity purchase contracts</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <Clock className="w-8 h-8 text-blue-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Active Contracts</p>
                            <p className="text-2xl font-bold text-gray-900">{activeContracts}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Completed</p>
                            <p className="text-2xl font-bold text-gray-900">{completedContracts}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <FileText className="w-8 h-8 text-purple-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Contracts</p>
                            <p className="text-2xl font-bold text-gray-900">{contracts.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-primary-600 font-bold">₹</span>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Value</p>
                            <p className="text-2xl font-bold text-gray-900">
                                ₹{(totalValue / 100000).toFixed(1)}L
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contracts Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Contract Details</h2>
                    <p className="text-sm text-gray-600">All your commodity purchase agreements</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Contract ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Farmer
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Commodity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quantity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Price
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Total Value
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Delivery Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Payment
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {contracts.map((contract) => (
                                <tr key={contract.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {contract.id}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                                                <span className="text-xs font-medium text-primary-700">
                                                    {contract.farmer.split(' ').map(n => n[0]).join('')}
                                                </span>
                                            </div>
                                            <span className="ml-3">{contract.farmer}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {contract.commodity}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {contract.quantity} Quintals
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        ₹{contract.price}/Quintal
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        ₹{(contract.price * contract.quantity).toLocaleString('en-IN')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {new Date(contract.deliveryDate).toLocaleDateString('en-IN')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {getStatusIcon(contract.status)}
                                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(contract.status)}`}>
                                                {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPaymentStatusColor(contract.paymentStatus)}`}>
                                            {contract.paymentStatus.charAt(0).toUpperCase() + contract.paymentStatus.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleViewContract(contract.id)}
                                                className="text-primary-600 hover:text-primary-900 flex items-center"
                                            >
                                                <Eye className="w-4 h-4 mr-1" />
                                                View
                                            </button>
                                            <button
                                                onClick={() => handleDownloadContract(contract.id)}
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

            {/* Contract Management Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Contract Management Tips</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                    <div>
                        <h4 className="font-medium mb-2">Payment Best Practices:</h4>
                        <ul className="space-y-1">
                            <li>• Make payments on time to build trust</li>
                            <li>• Use secure payment methods</li>
                            <li>• Keep payment receipts for records</li>
                            <li>• Communicate any payment delays early</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">Delivery Management:</h4>
                        <ul className="space-y-1">
                            <li>• Confirm delivery dates in advance</li>
                            <li>• Inspect quality upon delivery</li>
                            <li>• Document any quality issues</li>
                            <li>• Provide feedback to farmers</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contracts;