import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    Package,
    TrendingUp,
    Receipt,
    ShoppingCart,
    CreditCard,
    Inbox,
    Archive,
    FileText,
    Search,
    MessageSquare,
    Users,
    CheckCircle,
    BarChart3,
    FileSearch
} from 'lucide-react';

const menuItems = {
    farmer: [
        { path: '/farmer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/farmer/store-crop', label: 'Store Crop', icon: Package },
        { path: '/farmer/price-forecast', label: 'Price Forecast', icon: TrendingUp },
        { path: '/farmer/my-receipts', label: 'My Receipts', icon: Receipt },
        { path: '/farmer/marketplace', label: 'Marketplace', icon: ShoppingCart },
        { path: '/farmer/loans', label: 'Loans', icon: CreditCard },
    ],
    warehouse: [
        { path: '/warehouse/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/warehouse/incoming-requests', label: 'Incoming Requests', icon: Inbox },
        { path: '/warehouse/stored-inventory', label: 'Stored Inventory', icon: Archive },
        { path: '/warehouse/generate-receipt', label: 'Generate Receipt', icon: FileText },
        { path: '/warehouse/dispatch', label: 'Dispatch', icon: Package },
    ],
    buyer: [
        { path: '/buyer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/buyer/browse-inventory', label: 'Browse Inventory', icon: Search },
        { path: '/buyer/create-bid', label: 'Create Bid', icon: MessageSquare },
        { path: '/buyer/contracts', label: 'Contracts', icon: FileText },
    ],
    admin: [
        { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/admin/user-management', label: 'User Management', icon: Users },
        { path: '/admin/warehouse-approval', label: 'Warehouse Approval', icon: CheckCircle },
        { path: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
        { path: '/admin/system-logs', label: 'System Logs', icon: FileSearch },
    ],
};

const Sidebar: React.FC = () => {
    const { user } = useAuth();

    if (!user) return null;

    const items = menuItems[user.role] || [];

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h1 className="text-xl font-bold text-green-700">AgriLink Ledger</h1>
                <p className="text-sm text-gray-600 mt-1" style={{ textTransform: 'capitalize' }}>{user.role} Portal</p>
            </div>

            <nav className="sidebar-nav">
                {items.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? 'active' : ''}`
                            }
                        >
                            <Icon />
                            {item.label}
                        </NavLink>
                    );
                })}
            </nav>
        </div>
    );
};

export default Sidebar;