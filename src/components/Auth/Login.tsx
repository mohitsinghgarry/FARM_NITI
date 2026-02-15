import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Leaf, Mail, Lock, UserCheck } from 'lucide-react';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<UserRole>('farmer');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const success = await login(email, password, role);
            if (success) {
                const redirectPaths = {
                    farmer: '/farmer/dashboard',
                    warehouse: '/warehouse/dashboard',
                    buyer: '/buyer/dashboard',
                    admin: '/admin/dashboard',
                };
                navigate(redirectPaths[role]);
            } else {
                setError('Invalid credentials. Please check your email and role.');
            }
        } catch (err) {
            setError('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const quickLogin = (userRole: UserRole) => {
        const credentials = {
            farmer: 'farmer@test.com',
            warehouse: 'warehouse@test.com',
            buyer: 'buyer@test.com',
            admin: 'admin@test.com',
        };
        setEmail(credentials[userRole]);
        setPassword('password');
        setRole(userRole);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="text-center mb-6">
                    <div className="flex items-center justify-center mb-4">
                        <Leaf style={{ width: '2.5rem', height: '2.5rem', color: '#16a34a' }} />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">AgriLink Ledger</h1>
                    <p className="text-gray-600 mt-2">Agricultural Storage & Marketplace Platform</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Mail style={{ width: '1rem', height: '1rem', display: 'inline', marginRight: '0.5rem' }} />
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="input"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Lock style={{ width: '1rem', height: '1rem', display: 'inline', marginRight: '0.5rem' }} />
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input"
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <UserCheck style={{ width: '1rem', height: '1rem', display: 'inline', marginRight: '0.5rem' }} />
                            Select Role
                        </label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value as UserRole)}
                            className="select"
                        >
                            <option value="farmer">Farmer</option>
                            <option value="warehouse">Warehouse</option>
                            <option value="buyer">Buyer</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    {error && (
                        <div className="bg-red-100 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-4 text-center">Quick Login (Demo)</p>
                    <div className="grid grid-cols-2 gap-2">
                        {(['farmer', 'warehouse', 'buyer', 'admin'] as UserRole[]).map((userRole) => (
                            <button
                                key={userRole}
                                onClick={() => quickLogin(userRole)}
                                className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded transition-colors"
                                style={{ textTransform: 'capitalize' }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                            >
                                {userRole}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;