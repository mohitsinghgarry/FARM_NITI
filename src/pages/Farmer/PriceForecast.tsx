import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockApi } from '../../services/mockApi';
import { PriceForecast as PriceForecastType } from '../../types';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const PriceForecast: React.FC = () => {
    const [forecast, setForecast] = useState<PriceForecastType | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchForecast = async () => {
            try {
                const data = await mockApi.getPriceForecast();
                setForecast(data);
            } catch (error) {
                console.error('Error fetching price forecast:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchForecast();
    }, []);

    if (loading) return <LoadingSpinner />;
    if (!forecast) return <div>Error loading forecast data</div>;

    // Prepare chart data
    const historicalData = forecast.historical_price.map((price, index) => ({
        day: `Day ${index + 1}`,
        historical: price,
        predicted: index < forecast.historical_price.length - 1 ? null : forecast.predicted_price[0],
        upper: index < forecast.historical_price.length - 1 ? null : forecast.confidence_upper[0],
        lower: index < forecast.historical_price.length - 1 ? null : forecast.confidence_lower[0],
    }));

    const predictedData = forecast.predicted_price.slice(1).map((price, index) => ({
        day: `Day ${forecast.historical_price.length + index + 1}`,
        historical: null as number | null,
        predicted: price,
        upper: forecast.confidence_upper[index + 1],
        lower: forecast.confidence_lower[index + 1],
    }));

    const chartData = [...historicalData, ...predictedData];

    const getRecommendationIcon = (recommendation: string) => {
        switch (recommendation) {
            case 'SELL NOW':
                return <AlertCircle className="w-5 h-5 text-red-500" />;
            case 'SELL SOON':
                return <Clock className="w-5 h-5 text-yellow-500" />;
            case 'HOLD':
                return <CheckCircle className="w-5 h-5 text-green-500" />;
            default:
                return <TrendingUp className="w-5 h-5 text-blue-500" />;
        }
    };

    const getRecommendationColor = (recommendation: string) => {
        switch (recommendation) {
            case 'SELL NOW':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'SELL SOON':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'HOLD':
                return 'bg-green-100 text-green-800 border-green-200';
            default:
                return 'bg-blue-100 text-blue-800 border-blue-200';
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <TrendingUp className="w-6 h-6 mr-2" />
                    Price Forecast
                </h1>
                <p className="text-gray-600">AI-powered price predictions for your stored commodities</p>
            </div>

            {/* Recommendation Badge */}
            <div className={`inline-flex items-center px-4 py-2 rounded-lg border ${getRecommendationColor(forecast.recommendation)}`}>
                {getRecommendationIcon(forecast.recommendation)}
                <span className="ml-2 font-semibold">Recommendation: {forecast.recommendation}</span>
            </div>

            {/* Price Chart */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-2">Onion Price Trend & Forecast</h2>
                    <p className="text-sm text-gray-600">Historical data and 30-day price prediction with confidence intervals</p>
                </div>

                <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis
                                label={{ value: 'Price (₹/Quintal)', angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip
                                formatter={(value, name) => [
                                    value ? `₹${value}` : 'N/A',
                                    name === 'historical' ? 'Historical Price' :
                                        name === 'predicted' ? 'Predicted Price' :
                                            name === 'upper' ? 'Upper Confidence' : 'Lower Confidence'
                                ]}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="historical"
                                stroke="#2563eb"
                                strokeWidth={2}
                                name="Historical Price"
                                connectNulls={false}
                            />
                            <Line
                                type="monotone"
                                dataKey="predicted"
                                stroke="#dc2626"
                                strokeWidth={2}
                                strokeDasharray="5 5"
                                name="Predicted Price"
                                connectNulls={false}
                            />
                            <Line
                                type="monotone"
                                dataKey="upper"
                                stroke="#9ca3af"
                                strokeWidth={1}
                                strokeDasharray="2 2"
                                name="Upper Confidence"
                                connectNulls={false}
                            />
                            <Line
                                type="monotone"
                                dataKey="lower"
                                stroke="#9ca3af"
                                strokeWidth={1}
                                strokeDasharray="2 2"
                                name="Lower Confidence"
                                connectNulls={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Market Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Insights</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Current Price:</span>
                            <span className="font-semibold">₹{forecast.historical_price[forecast.historical_price.length - 1]}/Quintal</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">30-Day Prediction:</span>
                            <span className="font-semibold text-green-600">₹{forecast.predicted_price[forecast.predicted_price.length - 1]}/Quintal</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Expected Growth:</span>
                            <span className="font-semibold text-green-600">
                                +{(((forecast.predicted_price[forecast.predicted_price.length - 1] - forecast.historical_price[forecast.historical_price.length - 1]) / forecast.historical_price[forecast.historical_price.length - 1]) * 100).toFixed(1)}%
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Factors Affecting Price</h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Seasonal demand increase expected</li>
                        <li>• Weather conditions favorable</li>
                        <li>• Export demand rising</li>
                        <li>• Storage capacity constraints</li>
                        <li>• Festival season approaching</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default PriceForecast;