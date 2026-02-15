import React, { useState } from 'react';
import { CreditCard, CheckCircle, AlertCircle, FileText, Calculator } from 'lucide-react';

const Loans: React.FC = () => {
    const [applicationSubmitted, setApplicationSubmitted] = useState(false);

    const handleApplyLoan = () => {
        setApplicationSubmitted(true);
        setTimeout(() => setApplicationSubmitted(false), 3000);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <CreditCard className="w-6 h-6 mr-2" />
                    Loans
                </h1>
                <p className="text-gray-600">Access credit against your stored commodities</p>
            </div>

            {/* Loan Eligibility Card */}
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg shadow-lg text-white p-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Loan Eligibility</h2>
                        <p className="text-primary-100 mb-4">Based on your stored commodities</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <p className="text-primary-200 text-sm">Eligible Amount</p>
                                <p className="text-3xl font-bold">₹50,000</p>
                            </div>
                            <div>
                                <p className="text-primary-200 text-sm">Interest Rate</p>
                                <p className="text-3xl font-bold">8%</p>
                                <p className="text-primary-200 text-xs">per annum</p>
                            </div>
                            <div>
                                <p className="text-primary-200 text-sm">Max Tenure</p>
                                <p className="text-3xl font-bold">90 Days</p>
                            </div>
                        </div>
                    </div>

                    <div className="hidden md:block">
                        <Calculator className="w-24 h-24 text-primary-200" />
                    </div>
                </div>
            </div>

            {/* Loan Application */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <FileText className="w-5 h-5 mr-2" />
                        Loan Application
                    </h3>

                    {applicationSubmitted ? (
                        <div className="text-center py-8">
                            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                            <h4 className="text-lg font-semibold text-green-800 mb-2">Application Submitted!</h4>
                            <p className="text-green-600">Your loan application has been submitted for review. You will receive a response within 24 hours.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Loan Amount (₹)
                                </label>
                                <input
                                    type="number"
                                    defaultValue="50000"
                                    max="50000"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                />
                                <p className="text-xs text-gray-500 mt-1">Maximum eligible: ₹50,000</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tenure (Days)
                                </label>
                                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                                    <option value="30">30 Days</option>
                                    <option value="60">60 Days</option>
                                    <option value="90">90 Days</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Purpose
                                </label>
                                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                                    <option value="farming">Farming Operations</option>
                                    <option value="equipment">Equipment Purchase</option>
                                    <option value="seeds">Seeds & Fertilizers</option>
                                    <option value="personal">Personal Use</option>
                                </select>
                            </div>

                            <button
                                onClick={handleApplyLoan}
                                className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
                            >
                                Apply for Loan
                            </button>
                        </div>
                    )}
                </div>

                {/* Loan Details */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Loan Details</h3>

                    <div className="space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-center mb-2">
                                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                                <h4 className="font-medium text-green-800">Collateral-Free</h4>
                            </div>
                            <p className="text-sm text-green-700">
                                Your stored commodities serve as collateral. No additional security required.
                            </p>
                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div className="flex items-center mb-2">
                                <AlertCircle className="w-5 h-5 text-blue-500 mr-2" />
                                <h4 className="font-medium text-blue-800">Quick Processing</h4>
                            </div>
                            <p className="text-sm text-blue-700">
                                Get approval within 24 hours. Funds disbursed directly to your account.
                            </p>
                        </div>

                        <div className="border-t pt-4">
                            <h4 className="font-medium text-gray-900 mb-3">Loan Features:</h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    No processing fees
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Flexible repayment options
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Competitive interest rates
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Digital documentation
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* EMI Calculator */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">EMI Calculator</h3>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600">Loan Amount</p>
                        <p className="text-xl font-bold text-gray-900">₹50,000</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600">Interest Rate</p>
                        <p className="text-xl font-bold text-gray-900">8% p.a.</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600">Tenure</p>
                        <p className="text-xl font-bold text-gray-900">90 Days</p>
                    </div>
                    <div className="bg-primary-50 rounded-lg p-4">
                        <p className="text-sm text-primary-600">Monthly EMI</p>
                        <p className="text-xl font-bold text-primary-700">₹17,067</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Loans;