import React, { useState, useEffect } from 'react';
import { mockApi } from '../../services/mockApi';
import { StorageRequest } from '../../types';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { Inbox, CheckCircle, XCircle, Clock, User } from 'lucide-react';

const IncomingRequests: React.FC = () => {
    const [requests, setRequests] = useState<StorageRequest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const data = await mockApi.getStorageRequests();
                setRequests(data);
            } catch (error) {
                console.error('Error fetching storage requests:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, []);

    const handleApprove = (requestId: string) => {
        setRequests(requests.map(req =>
            req.id === requestId
                ? { ...req, status: 'approved' }
                : req
        ));
        alert(`Storage request ${requestId} approved!`);
    };

    const handleReject = (requestId: string) => {
        setRequests(requests.map(req =>
            req.id === requestId
                ? { ...req, status: 'rejected' }
                : req
        ));
        alert(`Storage request ${requestId} rejected.`);
    };

    if (loading) return <LoadingSpinner />;

    const pendingRequests = requests.filter(req => req.status === 'pending');
    const processedRequests = requests.filter(req => req.status !== 'pending');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <Inbox className="w-6 h-6 mr-2" />
                    Incoming Requests
                </h1>
                <p className="text-gray-600">Review and approve storage requests from farmers</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <Clock className="w-8 h-8 text-yellow-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                            <p className="text-2xl font-bold text-gray-900">{pendingRequests.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Approved Today</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {processedRequests.filter(req => req.status === 'approved').length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <User className="w-8 h-8 text-blue-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Requests</p>
                            <p className="text-2xl font-bold text-gray-900">{requests.length}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pending Requests */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Pending Approval</h2>
                    <p className="text-sm text-gray-600">Storage requests awaiting your review</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Farmer Name
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Commodity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quantity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Request Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {requests.map((request) => (
                                <tr key={request.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                                                <span className="text-sm font-medium text-primary-700">
                                                    {request.farmer_name.split(' ').map(n => n[0]).join('')}
                                                </span>
                                            </div>
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">{request.farmer_name}</div>
                                                <div className="text-sm text-gray-500">Farmer ID: F{request.id.slice(-3)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                                                <span className="text-xs font-medium text-green-700">
                                                    {request.commodity.charAt(0)}
                                                </span>
                                            </div>
                                            <span className="ml-2">{request.commodity}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {request.quantity} Quintals
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {new Date().toLocaleDateString('en-IN')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                request.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                    'bg-red-100 text-red-800'
                                            }`}>
                                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        {request.status === 'pending' ? (
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => handleApprove(request.id)}
                                                    className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors text-xs flex items-center"
                                                >
                                                    <CheckCircle className="w-3 h-3 mr-1" />
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(request.id)}
                                                    className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition-colors text-xs flex items-center"
                                                >
                                                    <XCircle className="w-3 h-3 mr-1" />
                                                    Reject
                                                </button>
                                            </div>
                                        ) : (
                                            <span className="text-gray-500 text-xs">Processed</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="bg-white border border-blue-200 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                        Bulk Approve All
                    </button>
                    <button className="bg-white border border-blue-200 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                        Export Requests
                    </button>
                    <button className="bg-white border border-blue-200 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                        Send Notifications
                    </button>
                </div>
            </div>
        </div>
    );
};

export default IncomingRequests;