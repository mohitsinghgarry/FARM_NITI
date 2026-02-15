import React, { useState } from 'react';
import { CheckCircle, XCircle, Building, MapPin, Phone, Mail, FileText, Eye } from 'lucide-react';

interface WarehouseApplication {
    id: string;
    name: string;
    ownerName: string;
    email: string;
    phone: string;
    address: string;
    capacity: number;
    licenseNumber: string;
    applicationDate: string;
    status: 'pending' | 'approved' | 'rejected';
    documents: string[];
}

const WarehouseApproval: React.FC = () => {
    const [applications, setApplications] = useState<WarehouseApplication[]>([
        {
            id: 'WHA001',
            name: 'Green Valley Storage',
            ownerName: 'Suresh Patel',
            email: 'suresh@greenvalley.com',
            phone: '+91 98765 43210',
            address: 'Plot 45, Industrial Area, Nashik, Maharashtra',
            capacity: 5000,
            licenseNumber: 'WL2024001',
            applicationDate: '2024-02-10',
            status: 'pending',
            documents: ['License Certificate', 'Property Documents', 'Insurance Papers']
        },
        {
            id: 'WHA002',
            name: 'Modern Agri Hub',
            ownerName: 'Rajesh Kumar',
            email: 'info@modernagri.com',
            phone: '+91 87654 32109',
            address: 'Sector 12, Agri Park, Pune, Maharashtra',
            capacity: 8000,
            licenseNumber: 'WL2024002',
            applicationDate: '2024-02-12',
            status: 'pending',
            documents: ['License Certificate', 'Property Documents', 'Insurance Papers', 'Quality Certificates']
        },
        {
            id: 'WHA003',
            name: 'Prime Storage Solutions',
            ownerName: 'Anita Sharma',
            email: 'anita@primestorage.com',
            phone: '+91 76543 21098',
            address: 'NH-4, Warehouse District, Mumbai, Maharashtra',
            capacity: 12000,
            licenseNumber: 'WL2024003',
            applicationDate: '2024-02-08',
            status: 'approved',
            documents: ['License Certificate', 'Property Documents', 'Insurance Papers', 'Quality Certificates']
        }
    ]);

    const handleApprove = (applicationId: string) => {
        setApplications(applications.map(app =>
            app.id === applicationId
                ? { ...app, status: 'approved' as const }
                : app
        ));
        alert(`Warehouse application ${applicationId} approved!`);
    };

    const handleReject = (applicationId: string) => {
        setApplications(applications.map(app =>
            app.id === applicationId
                ? { ...app, status: 'rejected' as const }
                : app
        ));
        alert(`Warehouse application ${applicationId} rejected.`);
    };

    const handleViewDocuments = (applicationId: string) => {
        alert(`Viewing documents for application ${applicationId}`);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const pendingApplications = applications.filter(app => app.status === 'pending').length;
    const approvedApplications = applications.filter(app => app.status === 'approved').length;
    const totalCapacity = applications.filter(app => app.status === 'approved').reduce((sum, app) => sum + app.capacity, 0);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <Building className="w-6 h-6 mr-2" />
                    Warehouse Approval
                </h1>
                <p className="text-gray-600">Review and approve warehouse registration applications</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <Building className="w-8 h-8 text-yellow-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Pending Applications</p>
                            <p className="text-2xl font-bold text-gray-900">{pendingApplications}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Approved Warehouses</p>
                            <p className="text-2xl font-bold text-gray-900">{approvedApplications}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <FileText className="w-8 h-8 text-blue-500" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Applications</p>
                            <p className="text-2xl font-bold text-gray-900">{applications.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                            <span className="text-purple-600 font-bold text-sm">Q</span>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Capacity</p>
                            <p className="text-2xl font-bold text-gray-900">{(totalCapacity / 1000).toFixed(0)}K</p>
                            <p className="text-xs text-gray-500">Quintals</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Applications Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Warehouse Applications</h2>
                    <p className="text-sm text-gray-600">Review warehouse registration requests</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Warehouse Details
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Owner Information
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Capacity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    License
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Application Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {applications.map((application) => (
                                <tr key={application.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{application.name}</div>
                                            <div className="text-sm text-gray-500 flex items-center mt-1">
                                                <MapPin className="w-3 h-3 mr-1" />
                                                {application.address.substring(0, 30)}...
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{application.ownerName}</div>
                                            <div className="text-sm text-gray-500 flex items-center">
                                                <Mail className="w-3 h-3 mr-1" />
                                                {application.email}
                                            </div>
                                            <div className="text-sm text-gray-500 flex items-center">
                                                <Phone className="w-3 h-3 mr-1" />
                                                {application.phone}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {application.capacity.toLocaleString()} Quintals
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {application.licenseNumber}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {new Date(application.applicationDate).toLocaleDateString('en-IN')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(application.status)}`}>
                                            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleViewDocuments(application.id)}
                                                className="text-blue-600 hover:text-blue-900 flex items-center"
                                            >
                                                <Eye className="w-4 h-4 mr-1" />
                                                View Docs
                                            </button>
                                            {application.status === 'pending' && (
                                                <>
                                                    <button
                                                        onClick={() => handleApprove(application.id)}
                                                        className="text-green-600 hover:text-green-900 flex items-center"
                                                    >
                                                        <CheckCircle className="w-4 h-4 mr-1" />
                                                        Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(application.id)}
                                                        className="text-red-600 hover:text-red-900 flex items-center"
                                                    >
                                                        <XCircle className="w-4 h-4 mr-1" />
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Approval Guidelines */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Approval Guidelines</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                    <div>
                        <h4 className="font-medium mb-2">Required Documents:</h4>
                        <ul className="space-y-1">
                            <li>• Valid warehouse license certificate</li>
                            <li>• Property ownership or lease documents</li>
                            <li>• Insurance coverage papers</li>
                            <li>• Quality control certifications</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">Verification Checklist:</h4>
                        <ul className="space-y-1">
                            <li>• Verify license authenticity</li>
                            <li>• Check storage capacity claims</li>
                            <li>• Validate insurance coverage</li>
                            <li>• Confirm location accessibility</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WarehouseApproval;