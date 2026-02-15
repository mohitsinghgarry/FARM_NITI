import React, { useState, useEffect } from 'react';
import { mockApi } from '../../services/mockApi';
import { Bid } from '../../types';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { ShoppingCart, CheckCircle, Clock, DollarSign } from 'lucide-react';

const Marketplace: React.FC = () => {
    const [bids, setBids] = useState<Bid[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBids = async () => {
            try {
                const data = await mockApi.getMarketplaceBids();
                setBids(data);
            } catch (error) {
                console.error('Error fetching marketplace bids:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBids();
    }, []);

    const handleAcceptBid = (bidId: string) => {
        setBids(bids.map(bid =>
            bid.id === bidId
                ? { ...bid, status: 'accepted' as any }
                : bid
        ));
        alert(`Bid ${bidId} accepted! Contract will be generated.`);
    };

    const handleRejectBid = (bidId: string) => {
        setBids(bids.filter(bid => bid.id !== bidId));
        alert(`Bid ${bidId} rejected.`);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <ShoppingCart className="w-6 h-6 mr-2" />
                    Marketplace
                </h1>
                <p className="text-gray-600">Review and accept bids from buyers for your stored commodities</p>
            </div>

            {/* Market Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <DollarSign className="w-8 h-8 text-green-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Active Bids</p>
                            <p className="text-2xl font-bold text-gray-900">{bids.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <CheckCircle className="w-8 h-8 text-blue-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Highest Bid</p>
                            <p className="text-2xl font-bold text-gray-900">
                                ₹{Math.max(...bids.map(bid => bid.offered_price))}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <Clock className="w-8 h-8 text-yellow-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Avg. Contract</p>
                            <p className="text-2xl font-bold text-gray-900">32 Days</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bids Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Current Bids</h2>
                    <p className="text-sm text-gray-600">Bids received for your stored commodities</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Buyer Name
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Offered Price
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quantity Required
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Contract Duration
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Total Value
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {bids.map((bid) => (
                                <tr key={bid.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                                                <span className="text-sm font-medium text-primary-700">
                                                    {bid.buyer_name.split(' ').map(n => n[0]).join('')}
                                                </span>
                                            </div>
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">{bid.buyer_name}</div>
                                                <div className="text-sm text-gray-500">Verified Buyer</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <div className="flex items-center">
                                            <DollarSign className="w-4 h-4 text-green-500 mr-1" />
                                            <span className="font-semibold">₹{bid.offered_price}</span>
                                            <span className="text-gray-500 ml-1">/Quintal</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {bid.quantity} Quintals
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {bid.contract_duration}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <span className="font-semibold text-green-600">
                                            ₹{(bid.offered_price * bid.quantity).toLocaleString('en-IN')}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleAcceptBid(bid.id)}
                                                className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors text-xs"
                                            >
                                                Accept
                                            </button>
                                            <button
                                                onClick={() => handleRejectBid(bid.id)}
                                                className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition-colors text-xs"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Market Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Marketplace Tips</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                    <div>
                        <h4 className="font-medium mb-2">Evaluating Bids:</h4>
                        <ul className="space-y-1">
                            <li>• Compare with current market prices</li>
                            <li>• Consider contract duration</li>
                            <li>• Check buyer's rating and history</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">Best Practices:</h4>
                        <ul className="space-y-1">
                            <li>• Don't rush to accept first bid</li>
                            <li>• Negotiate terms if needed</li>
                            <li>• Keep some inventory for price appreciation</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Marketplace;