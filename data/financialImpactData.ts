export interface DowntimeCost {
    category: string;
    amount: number;
}

export interface CostBenefit {
    category: string;
    services: string;
    potentialLoss: number;
    serviceCost: number;
}

export interface FinancialTrendPoint {
    month: string;
    potentialLoss: number;
    serviceCost: number;
}

export interface MitigationData {
    category: string;
    withServices: number; // Potential loss with services
    withoutServices: number; // Potential loss without services
}

export const callCenterDowntimeCosts: DowntimeCost[] = [
    { category: 'Detection & Escalation Costs', amount: 83750 },
    { category: 'Response & Remediation Costs', amount: 175000 },
    { category: 'Revenue & Business Loss', amount: 1067000 },
    { category: 'Post-Breach Costs', amount: 725000 },
];

export const callCenterCostBenefitAnalysis: CostBenefit[] = [
    { category: 'Detection & Escalation', services: 'Cyber Threat Intelligence, Threat Hunting, Vulnerability Management', potentialLoss: 83750, serviceCost: 112250 },
    { category: 'Response & Remediation', services: 'Detection Rule Breakdown & Gaps, Monitoring and Response', potentialLoss: 175000, serviceCost: 26250 },
    { category: 'Revenue & Business Loss', services: 'Threat exposure Management, Business impact Analysis, Disaster Recovery plan', potentialLoss: 1067000, serviceCost: 150000 },
    { category: 'Post-Breach Costs', services: 'Threat Hunting', potentialLoss: 725000, serviceCost: 61000 },
];

export const callCenterTrendData: FinancialTrendPoint[] = [
    { month: 'Jul \'23', potentialLoss: 2500000, serviceCost: 340000 },
    { month: 'Aug \'23', potentialLoss: 2450000, serviceCost: 342000 },
    { month: 'Sep \'23', potentialLoss: 2300000, serviceCost: 342000 },
    { month: 'Oct \'23', potentialLoss: 2200000, serviceCost: 345000 },
    { month: 'Nov \'23', potentialLoss: 2150000, serviceCost: 348000 },
    { month: 'Dec \'23', potentialLoss: 2000000, serviceCost: 350000 },
    { month: 'Jan \'24', potentialLoss: 1900000, serviceCost: 350000 },
    { month: 'Feb \'24', potentialLoss: 1850000, serviceCost: 351000 },
    { month: 'Mar \'24', potentialLoss: 1800000, serviceCost: 351000 },
    { month: 'Apr \'24', potentialLoss: 1700000, serviceCost: 352500 },
    { month: 'May \'24', potentialLoss: 1600000, serviceCost: 352500 },
    { month: 'Jun \'24', potentialLoss: 1550000, serviceCost: 355000 },
];

export const callCenterMitigationData: MitigationData[] = [
    { category: 'Detection & Escalation', withServices: 83750, withoutServices: 750000 },
    { category: 'Response & Remediation', withServices: 175000, withoutServices: 1500000 },
    { category: 'Revenue & Business Loss', withServices: 1067000, withoutServices: 2500000 },
    { category: 'Post-Breach Costs', withServices: 725000, withoutServices: 1800000 },
];

// E-commerce data
export const ecommerceDowntimeCosts: DowntimeCost[] = [
    { category: 'Detection & Escalation Costs', amount: 800000 },
    { category: 'Response & Remediation Costs', amount: 190000 },
    { category: 'Revenue & Business Loss', amount: 1143000 },
    { category: 'Post-Breach Costs', amount: 425000 },
];
export const ecommerceCostBenefitAnalysis: CostBenefit[] = [
    { category: 'Detection & Escalation', services: 'Cyber Threat Intelligence, Threat Hunting, Vulnerability Management', potentialLoss: 800000, serviceCost: 212250 },
    { category: 'Response & Remediation', services: 'Detection Rule Breakdown & Gaps, Monitoring and Response', potentialLoss: 190000, serviceCost: 26250 },
    { category: 'Revenue & Business Loss', services: 'Threat exposure Management, Business impact Analysis, Disaster Recovery plan', potentialLoss: 1143000, serviceCost: 60000 },
    { category: 'Post-Breach Costs', services: 'Threat Hunting', potentialLoss: 425000, serviceCost: 81000 },
];
export const ecommerceTrendData: FinancialTrendPoint[] = [
    { month: 'Jul \'23', potentialLoss: 3200000, serviceCost: 360000 },
    { month: 'Aug \'23', potentialLoss: 3150000, serviceCost: 362000 },
    { month: 'Sep \'23', potentialLoss: 3000000, serviceCost: 362000 },
    { month: 'Oct \'23', potentialLoss: 2900000, serviceCost: 365000 },
    { month: 'Nov \'23', potentialLoss: 2850000, serviceCost: 368000 },
    { month: 'Dec \'23', potentialLoss: 2700000, serviceCost: 370000 },
    { month: 'Jan \'24', potentialLoss: 2650000, serviceCost: 370000 },
    { month: 'Feb \'24', potentialLoss: 2600000, serviceCost: 371000 },
    { month: 'Mar \'24', potentialLoss: 2580000, serviceCost: 371000 },
    { month: 'Apr \'24', potentialLoss: 2570000, serviceCost: 375000 },
    { month: 'May \'24', potentialLoss: 2560000, serviceCost: 378000 },
    { month: 'Jun \'24', potentialLoss: 2558000, serviceCost: 379500 },
];
export const ecommerceMitigationData: MitigationData[] = [
    { category: 'Detection & Escalation', withServices: 800000, withoutServices: 2100000 },
    { category: 'Response & Remediation', withServices: 190000, withoutServices: 1900000 },
    { category: 'Revenue & Business Loss', withServices: 1143000, withoutServices: 3200000 },
    { category: 'Post-Breach Costs', withServices: 425000, withoutServices: 2500000 },
];

// Mobile App data
export const mobileAppDowntimeCosts: DowntimeCost[] = [
    { category: 'Detection & Escalation Costs', amount: 76250 },
    { category: 'Response & Remediation Costs', amount: 130000 },
    { category: 'Revenue & Business Loss', amount: 681000 },
    { category: 'Post-Breach Costs', amount: 325000 },
];

export const mobileAppCostBenefitAnalysis: CostBenefit[] = [
    { category: 'Detection & Escalation', services: 'Cyber Threat Intelligence, Threat Hunting, Vulnerability Management', potentialLoss: 1212250, serviceCost: 120250 },
    { category: 'Response & Remediation', services: 'Detection Rule Breakdown & Gaps, Monitoring and Response', potentialLoss: 76250, serviceCost: 26250 },
    { category: 'Revenue & Business Loss', services: 'Threat exposure Management, Business impact Analysis, Disaster Recovery plan', potentialLoss: 130000, serviceCost: 40000 },
    { category: 'Post-Breach Costs', services: 'Threat Hunting', potentialLoss: 681000, serviceCost: 111000 },
];

export const mobileAppTrendData: FinancialTrendPoint[] = [
    { month: 'Jul \'23', potentialLoss: 4500000, serviceCost: 380000 },
    { month: 'Aug \'23', potentialLoss: 4400000, serviceCost: 382000 },
    { month: 'Sep \'23', potentialLoss: 4200000, serviceCost: 385000 },
    { month: 'Oct \'23', potentialLoss: 4000000, serviceCost: 388000 },
    { month: 'Nov \'23', potentialLoss: 3800000, serviceCost: 390000 },
    { month: 'Dec \'23', potentialLoss: 3600000, serviceCost: 395000 },
    { month: 'Jan \'24', potentialLoss: 3400000, serviceCost: 395000 },
    { month: 'Feb \'24', potentialLoss: 3200000, serviceCost: 398000 },
    { month: 'Mar \'24', potentialLoss: 3000000, serviceCost: 400000 },
    { month: 'Apr \'24', potentialLoss: 2800000, serviceCost: 401000 },
    { month: 'May \'24', potentialLoss: 2600000, serviceCost: 402000 },
    { month: 'Jun \'24', potentialLoss: 2100000, serviceCost: 405000 },
];

export const mobileAppMitigationData: MitigationData[] = [
    { category: 'Detection & Escalation', withServices: 76250, withoutServices: 900000 },
    { category: 'Response & Remediation', withServices: 130000, withoutServices: 1800000 },
    { category: 'Revenue & Business Loss', withServices: 1212250, withoutServices: 4000000 },
    { category: 'Post-Breach Costs', withServices: 681000, withoutServices: 2200000 },
];


export const financialImpactData = {
    callCenter: {
        downtimeCosts: callCenterDowntimeCosts,
        costBenefitAnalysis: callCenterCostBenefitAnalysis,
        trendData: callCenterTrendData,
        mitigationData: callCenterMitigationData,
    },
    ecommerce: {
        downtimeCosts: ecommerceDowntimeCosts,
        costBenefitAnalysis: ecommerceCostBenefitAnalysis,
        trendData: ecommerceTrendData,
        mitigationData: ecommerceMitigationData,
    },
    mobileApp: {
        downtimeCosts: mobileAppDowntimeCosts,
        costBenefitAnalysis: mobileAppCostBenefitAnalysis,
        trendData: mobileAppTrendData,
        mitigationData: mobileAppMitigationData,
    }
};