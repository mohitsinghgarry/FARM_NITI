export type UserRole = 'farmer' | 'warehouse' | 'buyer' | 'admin';

export interface User {
    id: string;
    email: string;
    role: UserRole;
    name: string;
}

export interface AuthContextType {
    user: User | null;
    login: (email: string, password: string, role: UserRole) => Promise<boolean>;
    logout: () => void;
    isAuthenticated: boolean;
}

export interface KPICard {
    title: string;
    value: string;
    icon?: string;
}

export interface InventoryBatch {
    batch_id: string;
    commodity: string;
    quantity: number;
    grade: string;
    warehouse: string;
    storage_date: string;
    token_hash: string;
}

export interface Bid {
    id: string;
    buyer_name: string;
    offered_price: number;
    quantity: number;
    contract_duration: string;
}

export interface PriceForecast {
    historical_price: number[];
    predicted_price: number[];
    confidence_upper: number[];
    confidence_lower: number[];
    recommendation: 'HOLD' | 'SELL NOW' | 'SELL SOON';
}

export interface StorageRequest {
    id: string;
    farmer_name: string;
    commodity: string;
    quantity: number;
    status: 'pending' | 'approved' | 'rejected';
}