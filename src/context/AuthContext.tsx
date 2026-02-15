import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: User[] = [
    { id: '1', email: 'farmer@test.com', role: 'farmer', name: 'John Farmer' },
    { id: '2', email: 'warehouse@test.com', role: 'warehouse', name: 'AgriStore Manager' },
    { id: '3', email: 'buyer@test.com', role: 'buyer', name: 'ABC Foods Ltd' },
    { id: '4', email: 'admin@test.com', role: 'admin', name: 'System Admin' },
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
        // Mock authentication
        const foundUser = mockUsers.find(u => u.email === email && u.role === role);
        if (foundUser) {
            setUser(foundUser);
            localStorage.setItem('agrilink_user', JSON.stringify(foundUser));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('agrilink_user');
    };

    React.useEffect(() => {
        const savedUser = localStorage.getItem('agrilink_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const value: AuthContextType = {
        user,
        login,
        logout,
        isAuthenticated: !!user,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};