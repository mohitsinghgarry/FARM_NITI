import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FileText, Hash, CheckCircle, Download } from 'lucide-react';

interface ReceiptForm {
    batchId: string;
    farmerName: string;
    commodity: string;
    quantity: number;
    grade: string;
    storageDate: string;
}

const GenerateReceipt: React.FC = () => {
    const [generatedReceipt, setGeneratedReceipt] = useState<any>(null);
    const { register, handleSubmit, formState: { errors }, reset } = useForm<ReceiptForm>();

    const onSubmit = async (data: ReceiptForm) => {
        // Simulate receipt generation
        await new Promise(resolve => setTimeout(resolve, 1000));

        const receipt = {
            ...data,
            receiptId: `RCP${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
            tokenHash: `0x${Math.random().toString(36).substr(2, 10).toUpperCase()}`,
            generatedAt: new Date().toISOString(),
            warehouseName: 'AgriStore Nashik',
            warehouseId: 'WH001'
        };

        setGeneratedReceipt(receipt);
    };

    const handleDownloadReceipt = () => {
        alert('Receipt downloaded successfully!');
    };

    const handleNewReceipt = () => {
        setGeneratedReceipt(null);
        reset();
    };

    if (generatedReceipt) {
        return (
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-8">
                    <div className="text-center mb-8">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-green-800 mb-2">Receipt Generated Successfully!</h2>
                        <p className="text-green-600">Digital storage receipt has been created and blockchain verified</p>
                    </div>

                    {/* Receipt Preview */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                        <div className="border-b border-gray-200 pb-4 mb-4">
                            <h3 className="text-lg font-bold text-gray-900">STORAGE RECEIPT</h3>
                            <p className="text-sm text-gray-600">AgriLink Ledger - Digital Storage Platform</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Receipt Details</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Receipt ID:</span>
                                        <span className="font-mono">{generatedReceipt.receiptId}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Batch ID:</span>
                                        <span className="font-mono">{generatedReceipt.batchId}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Generated:</span>
                                        <span>{new Date(generatedReceipt.generatedAt).toLocaleString('en-IN')}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Commodity Details</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Commodity:</span>
                                        <span>{generatedReceipt.commodity}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Quantity:</span>
                                        <span>{generatedReceipt.quantity} Quintals</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Grade:</span>
                                        <span>Grade {generatedReceipt.grade}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Farmer Details</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Name:</span>
                                        <span>{generatedReceipt.farmerName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Storage Date:</span>
                                        <span>{new Date(generatedReceipt.storageDate).toLocaleDateString('en-IN')}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Warehouse Details</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Warehouse:</span>
                                        <span>{generatedReceipt.warehouseName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Warehouse ID:</span>
                                        <span>{generatedReceipt.warehouseId}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">Blockchain Verification</h4>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Hash className="w-4 h-4 mr-2" />
                                        <span className="font-mono bg-gray-200 px-2 py-1 rounded">
                                            {generatedReceipt.tokenHash}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        <CheckCircle className="w-3 h-3 mr-1" />
                                        Verified
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center space-x-4">
                        <button
                            onClick={handleDownloadReceipt}
                            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Download Receipt
                        </button>
                        <button
                            onClick={handleNewReceipt}
                            className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                        >
                            Generate New Receipt
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <FileText className="w-6 h-6 mr-2" />
                    Generate Receipt
                </h1>
                <p className="text-gray-600">Create digital storage receipt for approved commodities</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Batch ID
                        </label>
                        <input
                            type="text"
                            {...register('batchId', { required: 'Batch ID is required' })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="Enter batch ID"
                        />
                        {errors.batchId && (
                            <p className="mt-1 text-sm text-red-600">{errors.batchId.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Farmer Name
                        </label>
                        <input
                            type="text"
                            {...register('farmerName', { required: 'Farmer name is required' })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="Enter farmer name"
                        />
                        {errors.farmerName && (
                            <p className="mt-1 text-sm text-red-600">{errors.farmerName.message}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                placeholder="Enter quantity"
                            />
                            {errors.quantity && (
                                <p className="mt-1 text-sm text-red-600">{errors.quantity.message}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Storage Date
                            </label>
                            <input
                                type="date"
                                {...register('storageDate', { required: 'Please select storage date' })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            />
                            {errors.storageDate && (
                                <p className="mt-1 text-sm text-red-600">{errors.storageDate.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="text-sm font-medium text-blue-800 mb-2">Receipt Features</h3>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Blockchain-verified digital receipt</li>
                            <li>• Unique token hash for authenticity</li>
                            <li>• Downloadable PDF format</li>
                            <li>• Tamper-proof storage record</li>
                        </ul>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
                    >
                        Generate Receipt
                    </button>
                </form>
            </div>
        </div>
    );
};

export default GenerateReceipt;