import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { MessageSquare, CheckCircle, DollarSign, Calendar, Package } from 'lucide-react';

interface BidForm {
    commodity: string;
    offeredPrice: number;
    quantity: number;
    contractDuration: string;
    deliveryLocation: string;
    paymentTerms: string;
    additionalNotes?: string;
}

const CreateBid: React.FC = () => {
    const [bidSubmitted, setBidSubmitted] = useState(false);
    const [generatedBidId, setGeneratedBidId] = useState('');

    const { register, handleSubmit, formState: { errors }, reset, watch } = useForm<BidForm>();

    const watchedPrice = watch('offeredPrice', 0);
    const watchedQuantity = watch('quantity', 0);
    const totalValue = watchedPrice * watchedQuantity;

    const onSubmit = async (data: BidForm) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        const bidId = `BID${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
        setGeneratedBidId(bidId);
        setBidSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setBidSubmitted(false);
            reset();
        }, 3000);
    };

    if (bidSubmitted) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-green-800 mb-2">Bid Submitted Successfully!</h2>
                    <p className="text-green-700 mb-4">
                        Your bid has been submitted to farmers and warehouses.
                    </p>
                    <div className="bg-white rounded-lg p-4 border border-green-200">
                        <p className="text-sm text-gray-600">Generated Bid ID:</p>
                        <p className="text-lg font-mono font-bold text-gray-900">{generatedBidId}</p>
                    </div>
                    <p className="text-sm text-green-600 mt-4">
                        You will be notified when farmers respond to your bid.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <MessageSquare className="w-6 h-6 mr-2" />
                    Create Bid
                </h1>
                <p className="text-gray-600">Submit your bid for agricultural commodities</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Package className="w-4 h-4 inline mr-2" />
                            Commodity
                        </label>
                        <select
                            {...register('commodity', { required: 'Please select a commodity' })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                            <option value="">Select Commodity</option>
                            <option value="Onion">Onion</option>
                            <option value="Potato">Potato</option>
                            <option value="Wheat">Wheat</option>
                            <option value="Rice">Rice</option>
                            <option value="Tomato">Tomato</option>
                        </select>
                        {errors.commodity && (
                            <p className="mt-1 text-sm text-red-600">{errors.commodity.message}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <DollarSign className="w-4 h-4 inline mr-2" />
                                Offered Price (₹/Quintal)
                            </label>
                            <input
                                type="number"
                                {...register('offeredPrice', {
                                    required: 'Please enter offered price',
                                    min: { value: 1, message: 'Price must be greater than 0' }
                                })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                placeholder="Enter price per quintal"
                            />
                            {errors.offeredPrice && (
                                <p className="mt-1 text-sm text-red-600">{errors.offeredPrice.message}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Quantity (Quintals)
                            </label>
                            <input
                                type="number"
                                {...register('quantity', {
                                    required: 'Please enter quantity',
                                    min: { value: 1, message: 'Quantity must be at least 1' }
                                })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                placeholder="Enter quantity needed"
                            />
                            {errors.quantity && (
                                <p className="mt-1 text-sm text-red-600">{errors.quantity.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Total Value Display */}
                    {totalValue > 0 && (
                        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                            <div className="flex justify-between items-center">
                                <span className="text-primary-700 font-medium">Total Bid Value:</span>
                                <span className="text-2xl font-bold text-primary-800">
                                    ₹{totalValue.toLocaleString('en-IN')}
                                </span>
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Calendar className="w-4 h-4 inline mr-2" />
                            Contract Duration
                        </label>
                        <select
                            {...register('contractDuration', { required: 'Please select contract duration' })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                            <option value="">Select Duration</option>
                            <option value="15 Days">15 Days</option>
                            <option value="30 Days">30 Days</option>
                            <option value="45 Days">45 Days</option>
                            <option value="60 Days">60 Days</option>
                            <option value="90 Days">90 Days</option>
                        </select>
                        {errors.contractDuration && (
                            <p className="mt-1 text-sm text-red-600">{errors.contractDuration.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Delivery Location
                        </label>
                        <input
                            type="text"
                            {...register('deliveryLocation', { required: 'Please enter delivery location' })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="Enter delivery address or location"
                        />
                        {errors.deliveryLocation && (
                            <p className="mt-1 text-sm text-red-600">{errors.deliveryLocation.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Payment Terms
                        </label>
                        <select
                            {...register('paymentTerms', { required: 'Please select payment terms' })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                            <option value="">Select Payment Terms</option>
                            <option value="Advance Payment">100% Advance Payment</option>
                            <option value="50% Advance">50% Advance, 50% on Delivery</option>
                            <option value="Payment on Delivery">Payment on Delivery</option>
                            <option value="30 Days Credit">30 Days Credit</option>
                        </select>
                        {errors.paymentTerms && (
                            <p className="mt-1 text-sm text-red-600">{errors.paymentTerms.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Additional Notes (Optional)
                        </label>
                        <textarea
                            {...register('additionalNotes')}
                            rows={3}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="Any specific requirements or notes for the seller..."
                        />
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="text-sm font-medium text-blue-800 mb-2">Bid Guidelines</h3>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Competitive pricing increases acceptance chances</li>
                            <li>• Clear payment terms build trust with sellers</li>
                            <li>• Flexible contract duration attracts more bids</li>
                            <li>• Quality specifications can be discussed post-acceptance</li>
                        </ul>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
                    >
                        Submit Bid
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateBid;