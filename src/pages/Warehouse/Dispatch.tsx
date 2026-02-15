import React, { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface DispatchItem {
    id: string;
    batchId: string;
    buyer: string;
    commodity: string;
    quantity: number;
    dispatchDate: string;
    status: 'pending' | 'in-transit' | 'delivered';
    trackingId?: string;
}

const Dispatch: React.FC = () => {
    const [dispatches, setDispatches] = useState<DispatchItem[]>([
        {
            id: 'DISP001',
            batchId: 'BATCH123',
            buyer: 'ABC Foods Ltd',
            commodity: 'Onion',
            quantity: 50,
            dispatchDate: '2024-02-15',
            status: 'pending'
        },
        {
            id: 'DISP002',
            batchId: 'BATCH124',
            buyer: 'XYZ Traders',
            commodity: 'Potato',
            quantity: 75,
            dispatchDate: '2024-02-14',
            status: 'in-transit',
            trackingId: 'TRK789456123'
        },
        {
            id: 'DISP003',
            batchId: 'BATCH125',
            buyer: 'Fresh Market Co',
            commodity: 'Wheat',
            quantity: 25,
            dispatchDate: '2024-02-13',
            status: 'delivered',
            trackingId: 'TRK789456124'
        }
    ]);

    const handleDispatch = (dispatchId: string) => {
        setDispatches(dispatches.map(dispatch =>
            dispatch.id === dispatchId
                ? {
                    ...dispatch,
                    status: 'in-transit' as const,
                    trackingId: `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`
                }
                : dispatch
        ));
        alert(`Dispatch ${dispatchId} initiated! Tracking ID generated.`);
    };

    const handleMarkDelivered = (dispatchId: string) => {
        setDispatches(dispatches.map(dispatch =>
            dispatch.id === dispatchId
                ? { ...dispatch, status: 'delivered' as const }
                : dispatch
        ));
        alert(`Dispatch ${dispatchId} marked as delivered!`);
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return <Clock className="w-5 h-5 text-yellow-500" />;
            case 'in-transit':
                return <Truck className="w-5 h-5 text-blue-500" />;
            case 'delivered':
                return <CheckCircle className="w-5 h-5 text-green-500" />;
            default:
                return <AlertCircle className="w-5 h-5 text-gray-500" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'in-transit':
                return 'bg-blue-100 text-blue-800';
            case 'delivered':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const pendingCount = dispatches.filter(d => d.status === 'pending').length;
    const inTransitCount = dispatches.filter(d => d.status === 'in-transit').length;
    const deliveredCount = dispatches.filter(d => d.status === 'delivered').length;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <Package className="w-6 h-6 mr-2" />
                    Dispatch
                </h1>
                <p className="text-gray-600">Manage commodity dispatches and deliveries</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <Clock className="w-8 h-8 text-yellow-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Pending Dispatch</p>
                            <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <Truck className="w-8 h-8 text-blue-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">In Transit</p>
                            <p className="text-2xl font-bold text-gray-900">{inTransitCount}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Delivered</p>
                            <p className="text-2xl font-bold text-gray-900">{deliveredCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dispatch Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Dispatch Management</h2>
                    <p className="text-sm text-gray-600">Track and manage all commodity dispatches</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Dispatch ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Batch ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Buyer
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Commodity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quantity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Dispatch Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Tracking ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {dispatches.map((dispatch) => (
                                <tr key={dispatch.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {dispatch.id}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {dispatch.batchId}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                                                <span className="text-xs font-medium text-primary-700">
                                                    {dispatch.buyer.split(' ').map(n => n[0]).join('')}
                                                </span>
                                            </div>
                                            <span className="ml-3">{dispatch.buyer}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {dispatch.commodity}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {dispatch.quantity} Quintals
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {new Date(dispatch.dispatchDate).toLocaleDateString('en-IN')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {getStatusIcon(dispatch.status)}
                                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(dispatch.status)}`}>
                                                {dispatch.status.charAt(0).toUpperCase() + dispatch.status.slice(1).replace('-', ' ')}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {dispatch.trackingId ? (
                                            <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                                                {dispatch.trackingId}
                                            </span>
                                        ) : (
                                            <span className="text-gray-400">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        {dispatch.status === 'pending' && (
                                            <button
                                                onClick={() => handleDispatch(dispatch.id)}
                                                className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition-colors text-xs"
                                            >
                                                Dispatch
                                            </button>
                                        )}
                                        {dispatch.status === 'in-transit' && (
                                            <button
                                                onClick={() => handleMarkDelivered(dispatch.id)}
                                                className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors text-xs"
                                            >
                                                Mark Delivered
                                            </button>
                                        )}
                                        {dispatch.status === 'delivered' && (
                                            <span className="text-green-600 text-xs">Completed</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Dispatch Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Dispatch Guidelines</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                    <div>
                        <h4 className="font-medium mb-2">Before Dispatch:</h4>
                        <ul className="space-y-1">
                            <li>• Verify commodity quality and quantity</li>
                            <li>• Check buyer's payment status</li>
                            <li>• Prepare necessary documentation</li>
                            <li>• Coordinate with logistics partner</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">During Transit:</h4>
                        <ul className="space-y-1">
                            <li>• Monitor shipment progress</li>
                            <li>• Maintain communication with buyer</li>
                            <li>• Handle any transit issues promptly</li>
                            <li>• Update delivery status regularly</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dispatch;