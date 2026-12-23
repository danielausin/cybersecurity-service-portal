import React, { useState, useMemo } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import TrendChart from '../components/TrendChart';
import { financialImpactData } from '../data/financialImpactData';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, Legend as RechartsLegend } from 'recharts';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; description?: string }> = ({ title, children, description }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-brand-secondary mb-2">{title}</h3>
        {description && <p className="text-sm text-brand-muted mb-4">{description}</p>}
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

const Legend: React.FC<{ items: { term: string; definition: string }[] }> = ({ items }) => (
    <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
        <strong className="text-brand-secondary block mb-2">Legend:</strong>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
            {items.map(item => (
                <div key={item.term} className="flex">
                    <dt className="font-bold text-brand-secondary w-32 flex-shrink-0">{item.term}:</dt>
                    <dd>{item.definition}</dd>
                </div>
            ))}
        </dl>
    </div>
);


const CallCenterTab: React.FC = () => {
    const { downtimeCosts, costBenefitAnalysis, trendData, mitigationData } = financialImpactData.callCenter;
    const initialServiceState: { [key: string]: boolean } = {};
    mitigationData.forEach(item => {
        initialServiceState[item.category] = false;
    });

    const [enabledServices, setEnabledServices] = useState(initialServiceState);

    const handleServiceToggle = (category: string) => {
        setEnabledServices(prev => ({ ...prev, [category]: !prev[category] }));
    };
    
    const radarChartData = useMemo(() => {
        return mitigationData.map(item => ({
            category: item.category,
            'Unmitigated Loss': item.withoutServices,
            'Current Potential Loss': enabledServices[item.category] ? item.withServices : item.withoutServices,
        }));
    }, [enabledServices, mitigationData]);
    
    const totalEstimatedLoss = useMemo(() => {
        return mitigationData.reduce((total, item) => {
            return total + (enabledServices[item.category] ? item.withServices : item.withoutServices);
        }, 0);
    }, [enabledServices, mitigationData]);


    return (
        <div className="space-y-6">
            <InfoCard title="Data Analysis">
                 <h4 className="text-md font-semibold text-brand-secondary mb-2">Cost-Benefit Analysis</h4>
                 <p className="text-sm text-brand-muted mb-4">This table compares the cost of cybersecurity services against the potential financial losses they are designed to mitigate, demonstrating a clear return on investment.</p>
                 <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Cost Category</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">CyberSecurity Service</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Financial Potential Loss</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Service Cost</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {costBenefitAnalysis.map(item => (
                            <tr key={item.category}>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-secondary">{item.category}</td>
                                <td className="px-3 py-4 text-sm text-brand-muted">{item.services}</td>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-warning">${item.potentialLoss.toLocaleString()}</td>
                                <td className="px-3 py-4 text-sm font-bold text-brand-primary">${item.serviceCost.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Legend items={[
                    { term: 'Financial Potential Loss', definition: 'The mitigated financial risk, representing the expected loss even with security services in place.' },
                    { term: 'Service Cost', definition: 'The annual cost of the cybersecurity services that address the corresponding risk category.' }
                ]} />
                
                <div className="mt-8">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Historical Trend: Potential Loss vs. Service Cost</h4>
                    <TrendChart data={trendData} title="" lines={[
                        { dataKey: 'potentialLoss', name: 'Potential Loss', stroke: '#F85149' },
                        { dataKey: 'serviceCost', name: 'Service Cost', stroke: '#58A6FF' },
                    ]} />
                </div>
            </InfoCard>

            <InfoCard 
                title="Call Center: 24-hour Downtime Scenario (RTO)"
                description="This scenario outlines the estimated financial impact of a 24-hour service outage for the Call Center. It includes immediate costs for detection and remediation, direct business losses from interrupted operations, and long-term costs related to regulatory fines, legal fees, and reputational damage."
            >
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Category</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {downtimeCosts.map(cost => (
                            <tr key={cost.category}>
                                <td className="px-4 py-3 text-sm text-brand-secondary">{cost.category}</td>
                                <td className="px-4 py-3 text-sm font-bold text-brand-warning">${cost.amount.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="bg-brand-bg">
                        <tr>
                            <td className="px-4 py-3 text-right font-bold text-brand-secondary">Total Estimated Loss:</td>
                            <td className="px-4 py-3 text-lg font-bold text-brand-danger">${downtimeCosts.reduce((sum, c) => sum + c.amount, 0).toLocaleString()}</td>
                        </tr>
                    </tfoot>
                </table>
            </InfoCard>
            
            <InfoCard title="Interactive Mitigation Analysis">
                <p className="text-sm text-brand-muted mb-4">This chart simulates the increase in potential financial loss if specific cybersecurity service categories were disabled. Uncheck a service to see its impact on the risk exposure.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="text-md font-semibold text-brand-secondary mb-3">Toggle Services:</h4>
                        <div className="space-y-3">
                            {Object.keys(enabledServices).map(category => (
                                <label key={category} className="flex items-center space-x-3 text-sm cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                        checked={enabledServices[category]}
                                        onChange={() => handleServiceToggle(category)}
                                    />
                                    <span className="text-brand-secondary">{category}</span>
                                </label>
                            ))}
                        </div>
                         <div className="mt-6 bg-brand-bg p-4 rounded-lg text-center">
                            <p className="text-sm text-brand-muted uppercase">Total Estimated Loss</p>
                            <p className="text-4xl font-bold text-brand-danger mt-2">${totalEstimatedLoss.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                             <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarChartData}>
                                <PolarGrid stroke="#30363D"/>
                                <PolarAngleAxis dataKey="category" tick={{ fill: '#C9D1D9', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} tickFormatter={(tick) => `$${tick/1000000}M`} stroke="#8B949E"/>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }}
                                    formatter={(value) => `$${Number(value).toLocaleString()}`}
                                />
                                <RechartsLegend wrapperStyle={{color: '#C9D1D9'}}/>
                                <Radar name="Unmitigated Loss" dataKey="Unmitigated Loss" stroke="#F85149" fill="transparent" strokeDasharray="5 5" />
                                <Radar name="Current Potential Loss" dataKey="Current Potential Loss" stroke="#58A6FF" fill="#58A6FF" fillOpacity={0.6} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </InfoCard>

        </div>
    )
}

const EcommerceTab: React.FC = () => {
    const { downtimeCosts, costBenefitAnalysis, trendData, mitigationData } = financialImpactData.ecommerce;
    const initialServiceState: { [key: string]: boolean } = {};
    mitigationData.forEach(item => {
        initialServiceState[item.category] = false;
    });

    const [enabledServices, setEnabledServices] = useState(initialServiceState);

    const handleServiceToggle = (category: string) => {
        setEnabledServices(prev => ({ ...prev, [category]: !prev[category] }));
    };
    
    const radarChartData = useMemo(() => {
        return mitigationData.map(item => ({
            category: item.category,
            'Unmitigated Loss': item.withoutServices,
            'Current Potential Loss': enabledServices[item.category] ? item.withServices : item.withoutServices,
        }));
    }, [enabledServices, mitigationData]);
    
    const totalEstimatedLoss = useMemo(() => {
        return mitigationData.reduce((total, item) => {
            return total + (enabledServices[item.category] ? item.withServices : item.withoutServices);
        }, 0);
    }, [enabledServices, mitigationData]);

    return (
        <div className="space-y-6">
             <InfoCard title="Data Analysis">
                 <h4 className="text-md font-semibold text-brand-secondary mb-2">Cost-Benefit Analysis</h4>
                 <p className="text-sm text-brand-muted mb-4">This table compares the cost of cybersecurity services against the potential financial losses they are designed to mitigate, demonstrating a clear return on investment.</p>
                 <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Cost Category</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">CyberSecurity Service</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Financial Potential Loss</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Service Cost</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {costBenefitAnalysis.map(item => (
                            <tr key={item.category}>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-secondary">{item.category}</td>
                                <td className="px-3 py-4 text-sm text-brand-muted">{item.services}</td>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-warning">${item.potentialLoss.toLocaleString()}</td>
                                <td className="px-3 py-4 text-sm font-bold text-brand-primary">${item.serviceCost.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Legend items={[
                    { term: 'Financial Potential Loss', definition: 'The mitigated financial risk, representing the expected loss even with security services in place.' },
                    { term: 'Service Cost', definition: 'The annual cost of the cybersecurity services that address the corresponding risk category.' }
                ]} />
                
                <div className="mt-8">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Historical Trend: Potential Loss vs. Service Cost</h4>
                    <TrendChart data={trendData} title="" lines={[
                        { dataKey: 'potentialLoss', name: 'Potential Loss', stroke: '#F85149' },
                        { dataKey: 'serviceCost', name: 'Service Cost', stroke: '#58A6FF' },
                    ]} />
                </div>
            </InfoCard>
            
            <InfoCard 
                title="E-commerce: 24-hour Downtime Scenario (RTO)"
                description="This scenario outlines the estimated financial impact of a 24-hour service outage for the E-commerce platform. It includes immediate costs for detection and remediation, direct business losses from interrupted operations, and long-term costs related to regulatory fines, legal fees, and reputational damage."
            >
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Category</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {downtimeCosts.map(cost => (
                            <tr key={cost.category}>
                                <td className="px-4 py-3 text-sm text-brand-secondary">{cost.category}</td>
                                <td className="px-4 py-3 text-sm font-bold text-brand-warning">${cost.amount.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="bg-brand-bg">
                        <tr>
                            <td className="px-4 py-3 text-right font-bold text-brand-secondary">Total Estimated Loss:</td>
                            <td className="px-4 py-3 text-lg font-bold text-brand-danger">${downtimeCosts.reduce((sum, c) => sum + c.amount, 0).toLocaleString()}</td>
                        </tr>
                    </tfoot>
                </table>
            </InfoCard>

            <InfoCard title="Interactive Mitigation Analysis">
                <p className="text-sm text-brand-muted mb-4">This chart simulates the increase in potential financial loss if specific cybersecurity service categories were disabled. Uncheck a service to see its impact on the risk exposure.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="text-md font-semibold text-brand-secondary mb-3">Toggle Services:</h4>
                        <div className="space-y-3">
                            {Object.keys(enabledServices).map(category => (
                                <label key={category} className="flex items-center space-x-3 text-sm cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                        checked={enabledServices[category]}
                                        onChange={() => handleServiceToggle(category)}
                                    />
                                    <span className="text-brand-secondary">{category}</span>
                                </label>
                            ))}
                        </div>
                         <div className="mt-6 bg-brand-bg p-4 rounded-lg text-center">
                            <p className="text-sm text-brand-muted uppercase">Total Estimated Loss</p>
                            <p className="text-4xl font-bold text-brand-danger mt-2">${totalEstimatedLoss.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                             <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarChartData}>
                                <PolarGrid stroke="#30363D"/>
                                <PolarAngleAxis dataKey="category" tick={{ fill: '#C9D1D9', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} tickFormatter={(tick) => `$${tick/1000000}M`} stroke="#8B949E"/>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }}
                                    formatter={(value) => `$${Number(value).toLocaleString()}`}
                                />
                                <RechartsLegend wrapperStyle={{color: '#C9D1D9'}}/>
                                <Radar name="Unmitigated Loss" dataKey="Unmitigated Loss" stroke="#F85149" fill="transparent" strokeDasharray="5 5" />
                                <Radar name="Current Potential Loss" dataKey="Current Potential Loss" stroke="#58A6FF" fill="#58A6FF" fillOpacity={0.6} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </InfoCard>
        </div>
    )
}

const MobileAppTab: React.FC = () => {
    const { downtimeCosts, costBenefitAnalysis, trendData, mitigationData } = financialImpactData.mobileApp;
    const initialServiceState: { [key: string]: boolean } = {};
    mitigationData.forEach(item => {
        initialServiceState[item.category] = false;
    });

    const [enabledServices, setEnabledServices] = useState(initialServiceState);

    const handleServiceToggle = (category: string) => {
        setEnabledServices(prev => ({ ...prev, [category]: !prev[category] }));
    };
    
    const radarChartData = useMemo(() => {
        return mitigationData.map(item => ({
            category: item.category,
            'Unmitigated Loss': item.withoutServices,
            'Current Potential Loss': enabledServices[item.category] ? item.withServices : item.withoutServices,
        }));
    }, [enabledServices, mitigationData]);
    
    const totalEstimatedLoss = useMemo(() => {
        return mitigationData.reduce((total, item) => {
            return total + (enabledServices[item.category] ? item.withServices : item.withoutServices);
        }, 0);
    }, [enabledServices, mitigationData]);


    return (
        <div className="space-y-6">
            <InfoCard title="Data Analysis">
                 <h4 className="text-md font-semibold text-brand-secondary mb-2">Cost-Benefit Analysis</h4>
                 <p className="text-sm text-brand-muted mb-4">This table compares the cost of cybersecurity services against the potential financial losses they are designed to mitigate, demonstrating a clear return on investment.</p>
                 <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Cost Category</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">CyberSecurity Service</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Financial Potential Loss</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Service Cost</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {costBenefitAnalysis.map(item => (
                            <tr key={item.category}>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-secondary">{item.category}</td>
                                <td className="px-3 py-4 text-sm text-brand-muted">{item.services}</td>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-warning">${item.potentialLoss.toLocaleString()}</td>
                                <td className="px-3 py-4 text-sm font-bold text-brand-primary">${item.serviceCost.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Legend items={[
                    { term: 'Financial Potential Loss', definition: 'The mitigated financial risk, representing the expected loss even with security services in place.' },
                    { term: 'Service Cost', definition: 'The annual cost of the cybersecurity services that address the corresponding risk category.' }
                ]} />
                
                <div className="mt-8">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Historical Trend: Potential Loss vs. Service Cost</h4>
                    <TrendChart data={trendData} title="" lines={[
                        { dataKey: 'potentialLoss', name: 'Potential Loss', stroke: '#F85149' },
                        { dataKey: 'serviceCost', name: 'Service Cost', stroke: '#58A6FF' },
                    ]} />
                </div>
            </InfoCard>

            <InfoCard 
                title="Mobile Application: 24-hour Downtime Scenario (RTO)"
                description="This scenario outlines the estimated financial impact of a 24-hour service outage for the Mobile Application. It includes immediate costs for detection and remediation, direct business losses from interrupted operations, and long-term costs related to regulatory fines, legal fees, and reputational damage."
            >
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Category</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {downtimeCosts.map(cost => (
                            <tr key={cost.category}>
                                <td className="px-4 py-3 text-sm text-brand-secondary">{cost.category}</td>
                                <td className="px-4 py-3 text-sm font-bold text-brand-warning">${cost.amount.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="bg-brand-bg">
                        <tr>
                            <td className="px-4 py-3 text-right font-bold text-brand-secondary">Total Estimated Loss:</td>
                            <td className="px-4 py-3 text-lg font-bold text-brand-danger">${downtimeCosts.reduce((sum, c) => sum + c.amount, 0).toLocaleString()}</td>
                        </tr>
                    </tfoot>
                </table>
            </InfoCard>

            <InfoCard title="Interactive Mitigation Analysis">
                <p className="text-sm text-brand-muted mb-4">This chart simulates the increase in potential financial loss if specific cybersecurity service categories were disabled. Uncheck a service to see its impact on the risk exposure.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="text-md font-semibold text-brand-secondary mb-3">Toggle Services:</h4>
                        <div className="space-y-3">
                            {Object.keys(enabledServices).map(category => (
                                <label key={category} className="flex items-center space-x-3 text-sm cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                        checked={enabledServices[category]}
                                        onChange={() => handleServiceToggle(category)}
                                    />
                                    <span className="text-brand-secondary">{category}</span>
                                </label>
                            ))}
                        </div>
                         <div className="mt-6 bg-brand-bg p-4 rounded-lg text-center">
                            <p className="text-sm text-brand-muted uppercase">Total Estimated Loss</p>
                            <p className="text-4xl font-bold text-brand-danger mt-2">${totalEstimatedLoss.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                             <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarChartData}>
                                <PolarGrid stroke="#30363D"/>
                                <PolarAngleAxis dataKey="category" tick={{ fill: '#C9D1D9', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} tickFormatter={(tick) => `$${tick/1000000}M`} stroke="#8B949E"/>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }}
                                    formatter={(value) => `$${Number(value).toLocaleString()}`}
                                />
                                <RechartsLegend wrapperStyle={{color: '#C9D1D9'}}/>
                                <Radar name="Unmitigated Loss" dataKey="Unmitigated Loss" stroke="#F85149" fill="transparent" strokeDasharray="5 5" />
                                <Radar name="Current Potential Loss" dataKey="Current Potential Loss" stroke="#58A6FF" fill="#58A6FF" fillOpacity={0.6} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </InfoCard>

        </div>
    )
}

const FinancialImpact: React.FC = () => {
    const tabs = [
        { label: 'Call Center', content: <CallCenterTab /> },
        { label: 'E-commerce', content: <EcommerceTab /> },
        { label: 'Mobile Application', content: <MobileAppTab /> },
    ];
    
    return (
        <div className="space-y-6">
            <Breadcrumbs path={['Home', 'Financial Impact']} />
            <h1 className="text-2xl font-bold text-brand-secondary mb-2">Financial Impact of Cyber Incidents</h1>
            <p className="text-brand-muted -mt-1 mb-6">Understand potential financial losses from cyber incidents and the value of your security services.</p>
            <TabbedContent tabs={tabs} />
        </div>
    );
};

export default FinancialImpact;
