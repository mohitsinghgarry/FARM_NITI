import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Package, CheckCircle } from 'lucide-react';

interface StoreCropForm {
    commodity: string;
    quantity: number;
    grade: string;
    warehouse: string;
}

const StoreCrop: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [generatedBatchId, setGeneratedBatchId] = useState('');

    const { register, handleSubmit, formState: { errors }, reset } = useForm<StoreCropForm>();

    const onSubmit = async (data: StoreCropForm) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        const batchId = `BATCH${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
        setGeneratedBatchId(batchId);
        setIsSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setIsSubmitted(false);
            reset();
        }, 3000);
    };

    if (isSubmitted) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-green-800 mb-2">Storage Request Submitted!</h2>
                    <p className="text-green-700 mb-4">
                        Your crop storage request has been successfully submitted.
                    </p>
                    <div className="bg-white rounded-lg p-4 border border-green-200">
                        <p className="text-sm text-gray-600">Generated Batch ID:</p>
                        <p className="text-lg font-mono font-bold text-gray-900">{generatedBatchId}</p>
                    </div>
                    <p className="text-sm text-green-600 mt-4">
                        You will receive a receipt once the warehouse approves your request.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <Package className="w-6 h-6 mr-2" />
                    Store Crop
                </h1>
                <p className="text-gray-600">Submit your crop for storage in our partner warehouses</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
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
                            placeholder="Enter quantity in quintals"
                        />
                        {errors.quantity && (
                            <p className="mt-1 text-sm text-red-600">{errors.quantity.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Grade
                        </label>
                        <select
                            {...register('grade', { required: 'Please select a grade' })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                            <option value="">Select Grade</option>
                            <option value="A">Grade A (Premium)</option>
                            <option value="B">Grade B (Standard)</option>
                            <option value="C">Grade C (Basic)</option>
                        </select>
                        {errors.grade && (
                            <p className="mt-1 text-sm text-red-600">{errors.grade.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Preferred Warehouse
                        </label>
                        <select
                            {...register('warehouse', { required: 'Please select a warehouse' })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                            <option value="">Select Warehouse</option>
                            <option value="AgriStore Nashik">AgriStore Nashik</option>
                            <option value="FarmStore Mumbai">FarmStore Mumbai</option>
                            <option value="GrainHub Delhi">GrainHub Delhi</option>
                            <option value="CropSafe Pune">CropSafe Pune</option>
                        </select>
                        {errors.warehouse && (
                            <p className="mt-1 text-sm text-red-600">{errors.warehouse.message}</p>
                        )}
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="text-sm font-medium text-blue-800 mb-2">Storage Terms</h3>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Storage fee: ₹50 per quintal per month</li>
                            <li>• Insurance coverage included</li>
                            <li>• Quality checks performed regularly</li>
                            <li>• Digital receipt with blockchain verification</li>
                        </ul>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
                    >
                        Submit Storage Request
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StoreCrop;