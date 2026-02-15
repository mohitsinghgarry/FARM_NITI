import React, { useState, useEffect } from 'react';
import { mockApi } from '../../services/mockApi';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { Search, Filter, MapPin, Star, ShoppingCart } from 'lucide-react';

interface InventoryItem {
    id: string;
    commodity: string;
    quantity: number;
    warehouse: string;
    current_price: number;
    grade: string;
    farmer?: string;
    storage_date?: string;
}

const BrowseInventory: React.FC = () => {
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCommodity, setFilterCommodity] = useState('');
    const [filterGrade, setFilterGrade] = useState('');

    useEffect(() => {
        const fetchInventory = async () => {
            try {
                const data = await mockApi.getBrowseInventory();
                setInventory(data);
            } catch (error) {
                console.error('Error fetching inventory:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchInventory();
    }, []);

    const handlePlaceBid = (itemId: string, commodity: string) => {
        alert(`Placing bid for ${commodity} (ID: ${itemId}). Redirecting to bid form...`);
    };

    const filteredInventory = inventory.filter(item => {
        const matchesSearch = item.commodity.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.warehouse.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCommodity = filterCommodity === '' || item.commodity === filterCommodity;
        const matchesGrade = filterGrade === '' || item.grade === filterGrade;
        return matchesSearch && matchesCommodity && matchesGrade;
    });

    const getGradeColor = (grade: string) => {
        switch (grade) {
            case 'A': return 'bg-green-100 text-green-800';
            case 'B': return 'bg-yellow-100 text-yellow-800';
            case 'C': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <Search className="w-6 h-6 mr-2" />
                    Browse Inventory
                </h1>
                <p className="text-gray-600">Discover available commodities from verified warehouses</p>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="relative">
                        <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search commodities or warehouses..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                    </div>

                    <select
                        value={filterCommodity}
                        onChange={(e) => setFilterCommodity(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                        <option value="">All Commodities</option>
                        <option value="Onion">Onion</option>
                        <option value="Potato">Potato</option>
                        <option value="Wheat">Wheat</option>
                        <option value="Rice">Rice</option>
                    </select>

                    <select
                        value={filterGrade}
                        onChange={(e) => setFilterGrade(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                        <option value="">All Grades</option>
                        <option value="A">Grade A</option>
                        <option value="B">Grade B</option>
                        <option value="C">Grade C</option>
                    </select>

                    <div className="text-sm text-gray-600 flex items-center">
                        <Filter className="w-4 h-4 mr-2" />
                        {filteredInventory.length} items found
                    </div>
                </div>
            </div>

            {/* Inventory Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInventory.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">{item.commodity}</h3>
                                    <div className="flex items-center mt-1">
                                        <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                                        <span className="text-sm text-gray-600">{item.warehouse}</span>
                                    </div>
                                </div>
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getGradeColor(item.grade)}`}>
                                    Grade {item.grade}
                                </span>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Available Quantity:</span>
                                    <span className="text-sm font-medium text-gray-900">{item.quantity} Quintals</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Current Price:</span>
                                    <span className="text-lg font-bold text-primary-600">₹{item.current_price}/Quintal</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Total Value:</span>
                                    <span className="text-sm font-medium text-gray-900">
                                        ₹{(item.current_price * item.quantity).toLocaleString('en-IN')}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-gray-200">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center">
                                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                                        <span className="text-sm text-gray-600">Quality Verified</span>
                                    </div>
                                    <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                        Available
                                    </span>
                                </div>

                                <button
                                    onClick={() => handlePlaceBid(item.id, item.commodity)}
                                    className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center"
                                >
                                    <ShoppingCart className="w-4 h-4 mr-2" />
                                    Place Bid
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredInventory.length === 0 && (
                <div className="text-center py-12">
                    <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No inventory found</h3>
                    <p className="text-gray-600">Try adjusting your search criteria or filters</p>
                </div>
            )}

            {/* Market Insights */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Market Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-700">
                    <div>
                        <h4 className="font-medium mb-2">Price Trends:</h4>
                        <ul className="space-y-1">
                            <li>• Onion prices trending upward (+2.5%)</li>
                            <li>• Wheat showing stability</li>
                            <li>• Potato prices slightly declining</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">Quality Distribution:</h4>
                        <ul className="space-y-1">
                            <li>• Grade A: 45% of inventory</li>
                            <li>• Grade B: 35% of inventory</li>
                            <li>• Grade C: 20% of inventory</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">Bidding Tips:</h4>
                        <ul className="space-y-1">
                            <li>• Compare prices across warehouses</li>
                            <li>• Consider transportation costs</li>
                            <li>• Check quality certifications</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrowseInventory;