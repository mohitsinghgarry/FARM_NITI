import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/Layout/DashboardLayout';
import Login from './components/Auth/Login';

// Farmer Pages
import FarmerDashboard from './pages/Farmer/Dashboard';
import StoreCrop from './pages/Farmer/StoreCrop';
import PriceForecast from './pages/Farmer/PriceForecast';
import MyReceipts from './pages/Farmer/MyReceipts';
import Marketplace from './pages/Farmer/Marketplace';
import Loans from './pages/Farmer/Loans';

// Warehouse Pages
import WarehouseDashboard from './pages/Warehouse/Dashboard';
import IncomingRequests from './pages/Warehouse/IncomingRequests';
import StoredInventory from './pages/Warehouse/StoredInventory';
import GenerateReceipt from './pages/Warehouse/GenerateReceipt';
import Dispatch from './pages/Warehouse/Dispatch';

// Buyer Pages
import BuyerDashboard from './pages/Buyer/Dashboard';
import BrowseInventory from './pages/Buyer/BrowseInventory';
import CreateBid from './pages/Buyer/CreateBid';
import Contracts from './pages/Buyer/Contracts';

// Admin Pages
import AdminDashboard from './pages/Admin/Dashboard';
import UserManagement from './pages/Admin/UserManagement';
import WarehouseApproval from './pages/Admin/WarehouseApproval';
import Analytics from './pages/Admin/Analytics';
import SystemLogs from './pages/Admin/SystemLogs';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Farmer Routes */}
            <Route path="/farmer" element={
              <ProtectedRoute allowedRoles={['farmer']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route path="dashboard" element={<FarmerDashboard />} />
              <Route path="store-crop" element={<StoreCrop />} />
              <Route path="price-forecast" element={<PriceForecast />} />
              <Route path="my-receipts" element={<MyReceipts />} />
              <Route path="marketplace" element={<Marketplace />} />
              <Route path="loans" element={<Loans />} />
            </Route>

            {/* Warehouse Routes */}
            <Route path="/warehouse" element={
              <ProtectedRoute allowedRoles={['warehouse']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route path="dashboard" element={<WarehouseDashboard />} />
              <Route path="incoming-requests" element={<IncomingRequests />} />
              <Route path="stored-inventory" element={<StoredInventory />} />
              <Route path="generate-receipt" element={<GenerateReceipt />} />
              <Route path="dispatch" element={<Dispatch />} />
            </Route>

            {/* Buyer Routes */}
            <Route path="/buyer" element={
              <ProtectedRoute allowedRoles={['buyer']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route path="dashboard" element={<BuyerDashboard />} />
              <Route path="browse-inventory" element={<BrowseInventory />} />
              <Route path="create-bid" element={<CreateBid />} />
              <Route path="contracts" element={<Contracts />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="user-management" element={<UserManagement />} />
              <Route path="warehouse-approval" element={<WarehouseApproval />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="system-logs" element={<SystemLogs />} />
            </Route>

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
