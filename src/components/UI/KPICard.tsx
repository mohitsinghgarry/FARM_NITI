import React from 'react';
import { KPICard as KPICardType } from '../../types';

interface KPICardProps {
    kpi: KPICardType;
    className?: string;
}

const KPICard: React.FC<KPICardProps> = ({ kpi, className = '' }) => {
    return (
        <div className={`card ${className}`}>
            <h3 className="text-sm font-medium text-gray-600 mb-2">{kpi.title}</h3>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
        </div>
    );
};

export default KPICard;