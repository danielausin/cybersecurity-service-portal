
import React, { useState, useMemo } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import { 
    benchmarkingData, 
    naicsSectors, 
    BenchmarkCompany,
    attackBenchmarkingData,
    cyberThreatCampaignsCardData,
    AttackBenchmarkCompany,
    highImpactIncidentsBenchmarkingData,
    highImpactIncidentsCardData,
    HighImpactIncidentsBenchmarkCompany,
    mttrBenchmarkingData,
    mttrAverageCardData,
    MttrBenchmarkCompany,
    mttdBenchmarkingData,
    mttdAverageCardData,
    MttdBenchmarkCompany,
    criticalVulnerabilitiesBenchmarkingData,
    criticalVulnerabilitiesCardData,
    CriticalVulnerabilitiesBenchmarkCompany
} from '../data/benchmarkingData';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend as RechartsLegend, BarChart, Bar, Cell } from 'recharts';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; description?: string }> = ({ title, children, description }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-brand-secondary mb-2">{title}</h3>
        {description && <p className="text-sm text-brand-muted mb-4">{description}</p>}
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

// --- PEER GROUP TAB ---
const PeerGroupTab: React.FC = () => {
    const { ourCompany, allCompanies } = benchmarkingData;
    const [selectedSectors, setSelectedSectors] = useState<string[]>(['52']);

    const handleSectorChange = (sectorCode: string) => {
        setSelectedSectors(prev =>
            prev.includes(sectorCode)
                ? prev.filter(s => s !== sectorCode)
                : [...prev, sectorCode]
        );
    };
    
    const filteredPeers = useMemo(() => {
        const peers = allCompanies.filter(c => c.id !== 'this-company');
        if (selectedSectors.length === 0) {
            return peers;
        }
        return peers.filter(c => selectedSectors.includes(c.sector));
    }, [selectedSectors, allCompanies]);

    const regionOrder = ['APAC', 'LATAM', 'USA', 'EMEA'];

    const avgScoreByRegion = useMemo(() => {
        const regionData: { [key: string]: { total: number, count: number } } = {};
        [...filteredPeers, ourCompany].forEach(c => {
            if (!regionData[c.region]) {
                regionData[c.region] = { total: 0, count: 0 };
            }
            regionData[c.region].total += c.threatScore;
            regionData[c.region].count += 1;
        });
        return regionOrder.map(region => ({
            name: region,
            'Average Score': regionData[region] ? regionData[region].total / regionData[region].count : 0
        }));
    }, [filteredPeers, ourCompany]);
    
    const ChartLegend: React.FC = () => (
        <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
            <strong className="text-brand-secondary block mb-2">Chart Legend:</strong>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <strong className="text-brand-secondary">X-Axis (Threat Scoring):</strong>
                    <p>A score from 1-100 indicating the overall cybersecurity threat exposure. Higher scores indicate greater risk.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Y-Axis (Region):</strong>
                    <p>The geographical region where the company primarily operates.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Bubble Size (Company Size):</strong>
                    <p>The size of the bubble corresponds to the number of employees in the company.</p>
                </div>
                 <div>
                    <strong className="text-brand-secondary">Bubble Color:</strong>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></div> Your Company</div>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-brand-primary mr-2"></div> Peer Companies</div>
                </div>
            </div>
        </div>
    );

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data: BenchmarkCompany = payload[0].payload;
            return (
                <div className="bg-brand-bg border border-brand-border rounded-lg p-3 text-sm text-brand-secondary shadow-lg">
                    <p className="font-bold">{data.name}</p>
                    <p><strong>Threat Score:</strong> {data.threatScore}</p>
                    <p><strong>Region:</strong> {data.region}</p>
                    <p><strong>Sector:</strong> {naicsSectors[data.sector]}</p>
                    <p><strong>Company Size:</strong> {data.size.toLocaleString()} employees</p>
                    <p><strong>Budget:</strong> ${Math.round(data.budget).toLocaleString()}</p>
                </div>
            );
        }
        return null;
    };
    
    return (
        <div className="space-y-6">
            <InfoCard title="Your Threat Scoring" description="This score represents your organization's overall cybersecurity threat exposure, calculated based on your threat profile, control effectiveness, and industry benchmarks. A lower score indicates a stronger, more resilient security posture.">
                <div className="text-center">
                    <p className="text-6xl font-bold text-yellow-400">{ourCompany.threatScore}</p>
                    <p className="text-brand-muted">out of 100</p>
                </div>
            </InfoCard>

            <InfoCard title="Peer Group Benchmarking" description="Visualize your company's threat score in relation to peers. Use the filters to refine the peer group based on industry sectors.">
                <div className="mb-4">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Filter by Industry Sector (NAICS):</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {Object.entries(naicsSectors).map(([code, name]) => (
                             <label key={code} className="flex items-center space-x-2 text-sm cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                    checked={selectedSectors.includes(code)}
                                    onChange={() => handleSectorChange(code)}
                                />
                                <span className="text-brand-secondary">{name}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis type="number" dataKey="threatScore" name="Threat Score" stroke="#8B949E" domain={[20, 100]} label={{ value: 'Threat Scoring (1-100)', position: 'insideBottom', offset: -15, fill: '#8B949E' }} />
                        <YAxis type="category" dataKey="region" name="Region" stroke="#8B949E" domain={regionOrder} />
                        <ZAxis type="number" dataKey="size" name="Company Size" range={[400, 2500]} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
                        <Scatter name="Peers" data={filteredPeers} fill="#58A6FF" shape="circle" />
                        <Scatter name="Your Company" data={[ourCompany]} fill="#FFC107" shape="circle" />
                    </ScatterChart>
                </ResponsiveContainer>
                <ChartLegend />
            </InfoCard>
            
            <InfoCard title="Average Threat Score by Region" description="Comparison of the average threat score for companies within each geographical region, based on the selected filters.">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={avgScoreByRegion}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="name" stroke="#8B949E" />
                        <YAxis stroke="#8B949E" domain={[0, 100]}/>
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: '#161B22', 
                                borderColor: '#30363D'
                            }}
                            labelStyle={{ color: '#C9D1D9' }}
                            itemStyle={{ color: '#C9D1D9' }}
                            cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                            formatter={(value: number) => value.toFixed(2)}
                        />
                        <Bar dataKey="Average Score" name="Average Score" >
                            {avgScoreByRegion.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.name === ourCompany.region ? '#FFC107' : '#58A6FF'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </InfoCard>
        </div>
    );
};


// --- CYBER ATTACKS TAB ---
const CyberAttacksTab: React.FC = () => {
    const { ourCompany, allCompanies } = attackBenchmarkingData;
    const [selectedSectors, setSelectedSectors] = useState<string[]>(['52']);

    const handleSectorChange = (sectorCode: string) => {
        setSelectedSectors(prev =>
            prev.includes(sectorCode)
                ? prev.filter(s => s !== sectorCode)
                : [...prev, sectorCode]
        );
    };
    
    const filteredPeers = useMemo(() => {
        const peers = allCompanies.filter(c => c.id !== 'this-company');
        if (selectedSectors.length === 0) {
            return peers;
        }
        return peers.filter(c => selectedSectors.includes(c.sector));
    }, [selectedSectors, allCompanies]);

    const regionOrder = ['APAC', 'LATAM', 'USA', 'EMEA'];

    const avgCampaignsByRegion = useMemo(() => {
        const regionData: { [key: string]: { total: number, count: number } } = {};
        [...filteredPeers, ourCompany].forEach(c => {
            if (!regionData[c.region]) {
                regionData[c.region] = { total: 0, count: 0 };
            }
            regionData[c.region].total += c.cyberThreatCampaigns;
            regionData[c.region].count += 1;
        });
        return regionOrder.map(region => ({
            name: region,
            'Average Score': regionData[region] ? regionData[region].total / regionData[region].count : 0
        }));
    }, [filteredPeers, ourCompany]);
    
    const AttackChartLegend: React.FC = () => (
        <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
            <strong className="text-brand-secondary block mb-2">Chart Legend:</strong>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <strong className="text-brand-secondary">X-Axis (Cyber Threat Campaigns):</strong>
                    <p>A score from 1-100 indicating the volume and sophistication of targeted cyber campaigns. Higher scores indicate a greater number of attacks.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Y-Axis (Region):</strong>
                    <p>The geographical region where the company primarily operates.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Bubble Size (Company Size):</strong>
                    <p>The size of the bubble corresponds to the number of employees in the company.</p>
                </div>
                 <div>
                    <strong className="text-brand-secondary">Bubble Color:</strong>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></div> Your Company</div>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-brand-primary mr-2"></div> Peer Companies</div>
                </div>
            </div>
        </div>
    );

    const AttackCustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data: AttackBenchmarkCompany = payload[0].payload;
            return (
                <div className="bg-brand-bg border border-brand-border rounded-lg p-3 text-sm text-brand-secondary shadow-lg">
                    <p className="font-bold">{data.name}</p>
                    <p><strong>Threat Campaigns:</strong> {data.cyberThreatCampaigns}</p>
                    <p><strong>Region:</strong> {data.region}</p>
                    <p><strong>Sector:</strong> {naicsSectors[data.sector]}</p>
                    <p><strong>Company Size:</strong> {data.size.toLocaleString()} employees</p>
                    <p><strong>Budget:</strong> ${Math.round(data.budget).toLocaleString()}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            <InfoCard title={cyberThreatCampaignsCardData.title} description={cyberThreatCampaignsCardData.description}>
                <div className="text-center">
                    <p className="text-6xl font-bold text-yellow-400">{cyberThreatCampaignsCardData.value}</p>
                    <p className="text-brand-muted">out of 100</p>
                </div>
            </InfoCard>

             <InfoCard title="Cyber Attacks Benchmarking" description="Visualize your company's cyber threat campaign exposure in relation to peers. Use the filters to refine the peer group based on industry sectors.">
                <div className="mb-4">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Filter by Industry Sector (NAICS):</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {Object.entries(naicsSectors).map(([code, name]) => (
                             <label key={code} className="flex items-center space-x-2 text-sm cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                    checked={selectedSectors.includes(code)}
                                    onChange={() => handleSectorChange(code)}
                                />
                                <span className="text-brand-secondary">{name}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis type="number" dataKey="cyberThreatCampaigns" name="Cyber Threat Campaigns" stroke="#8B949E" domain={[20, 100]} label={{ value: 'Cyber Threat Campaigns (1-100)', position: 'insideBottom', offset: -15, fill: '#8B949E' }} />
                        <YAxis type="category" dataKey="region" name="Region" stroke="#8B949E" domain={regionOrder} />
                        <ZAxis type="number" dataKey="size" name="Company Size" range={[400, 2500]} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<AttackCustomTooltip />} />
                        <Scatter name="Peers" data={filteredPeers} fill="#58A6FF" shape="circle" />
                        <Scatter name="Your Company" data={[ourCompany]} fill="#FFC107" shape="circle" />
                    </ScatterChart>
                </ResponsiveContainer>
                <AttackChartLegend />
            </InfoCard>
            <InfoCard title="Average Cyber Threat Campaigns by Region" description="Comparison of the average cyber threat campaign score for companies within each geographical region, based on the selected filters.">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={avgCampaignsByRegion}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="name" stroke="#8B949E" />
                        <YAxis stroke="#8B949E" domain={[0, 100]}/>
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: '#161B22', 
                                borderColor: '#30363D'
                            }}
                            labelStyle={{ color: '#C9D1D9' }}
                            itemStyle={{ color: '#C9D1D9' }}
                            cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                            formatter={(value: number) => value.toFixed(2)}
                        />
                        <Bar dataKey="Average Score" name="Average Score" >
                            {avgCampaignsByRegion.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.name === ourCompany.region ? '#FFC107' : '#58A6FF'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </InfoCard>
        </div>
    );
};

// --- NEW HIGH-IMPACT INCIDENTS TAB ---
const HighImpactIncidentsTab: React.FC = () => {
    const { ourCompany, allCompanies } = highImpactIncidentsBenchmarkingData;
    const [selectedSectors, setSelectedSectors] = useState<string[]>(['52']);

    const handleSectorChange = (sectorCode: string) => {
        setSelectedSectors(prev =>
            prev.includes(sectorCode)
                ? prev.filter(s => s !== sectorCode)
                : [...prev, sectorCode]
        );
    };

    const filteredPeers = useMemo(() => {
        const peers = allCompanies.filter(c => c.id !== 'this-company');
        if (selectedSectors.length === 0) {
            return peers;
        }
        return peers.filter(c => selectedSectors.includes(c.sector));
    }, [selectedSectors, allCompanies]);

    const regionOrder = ['APAC', 'LATAM', 'USA', 'EMEA'];

    const avgIncidentsByRegion = useMemo(() => {
        const regionData: { [key: string]: { total: number, count: number } } = {};
        [...filteredPeers, ourCompany].forEach(c => {
            if (!regionData[c.region]) {
                regionData[c.region] = { total: 0, count: 0 };
            }
            regionData[c.region].total += c.highImpactIncidents;
            regionData[c.region].count += 1;
        });
        return regionOrder.map(region => ({
            name: region,
            'Average Score': regionData[region] ? regionData[region].total / regionData[region].count : 0
        }));
    }, [filteredPeers, ourCompany]);

    const IncidentsChartLegend: React.FC = () => (
        <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
            <strong className="text-brand-secondary block mb-2">Chart Legend:</strong>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <strong className="text-brand-secondary">X-Axis (High-Impact Incidents):</strong>
                    <p>A score from 1-100 indicating the volume of high-impact incidents. Lower scores are better.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Y-Axis (Region):</strong>
                    <p>The geographical region where the company primarily operates.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Bubble Size (Company Size):</strong>
                    <p>The size of the bubble corresponds to the number of employees in the company.</p>
                </div>
                 <div>
                    <strong className="text-brand-secondary">Bubble Color:</strong>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></div> Your Company</div>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-brand-primary mr-2"></div> Peer Companies</div>
                </div>
            </div>
        </div>
    );

    const IncidentsCustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data: HighImpactIncidentsBenchmarkCompany = payload[0].payload;
            return (
                <div className="bg-brand-bg border border-brand-border rounded-lg p-3 text-sm text-brand-secondary shadow-lg">
                    <p className="font-bold">{data.name}</p>
                    <p><strong>High-Impact Incidents:</strong> {data.highImpactIncidents}</p>
                    <p><strong>Region:</strong> {data.region}</p>
                    <p><strong>Sector:</strong> {naicsSectors[data.sector]}</p>
                    <p><strong>Company Size:</strong> {data.size.toLocaleString()} employees</p>
                    <p><strong>Budget:</strong> ${Math.round(data.budget).toLocaleString()}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            <InfoCard title={highImpactIncidentsCardData.title} description={highImpactIncidentsCardData.description}>
                <div className="text-center">
                    <p className="text-6xl font-bold text-yellow-400">{highImpactIncidentsCardData.value}</p>
                    <p className="text-brand-muted">out of 100 (Lower is Better)</p>
                </div>
            </InfoCard>

             <InfoCard title="High-Impact Incidents Benchmarking" description="Visualize your company's high-impact incident score in relation to peers. Use the filters to refine the peer group based on industry sectors.">
                <div className="mb-4">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Filter by Industry Sector (NAICS):</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {Object.entries(naicsSectors).map(([code, name]) => (
                             <label key={code} className="flex items-center space-x-2 text-sm cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                    checked={selectedSectors.includes(code)}
                                    onChange={() => handleSectorChange(code)}
                                />
                                <span className="text-brand-secondary">{name}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis type="number" dataKey="highImpactIncidents" name="High-Impact Incidents" stroke="#8B949E" domain={[10, 100]} label={{ value: 'Number of High-Impact Incidents (1-100)', position: 'insideBottom', offset: -15, fill: '#8B949E' }} />
                        <YAxis type="category" dataKey="region" name="Region" stroke="#8B949E" domain={regionOrder} />
                        <ZAxis type="number" dataKey="size" name="Company Size" range={[400, 2500]} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<IncidentsCustomTooltip />} />
                        <Scatter name="Peers" data={filteredPeers} fill="#58A6FF" shape="circle" />
                        <Scatter name="Your Company" data={[ourCompany]} fill="#FFC107" shape="circle" />
                    </ScatterChart>
                </ResponsiveContainer>
                <IncidentsChartLegend />
            </InfoCard>

            <InfoCard title="Average High-Impact Incidents by Region" description="Comparison of the average high-impact incident score for companies within each geographical region, based on the selected filters.">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={avgIncidentsByRegion}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="name" stroke="#8B949E" />
                        <YAxis stroke="#8B949E" domain={[0, 100]}/>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#161B22',
                                borderColor: '#30363D'
                            }}
                            labelStyle={{ color: '#C9D1D9' }}
                            itemStyle={{ color: '#C9D1D9' }}
                            cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                            formatter={(value: number) => value.toFixed(2)}
                        />
                        <Bar dataKey="Average Score" name="Average Score" >
                            {avgIncidentsByRegion.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.name === ourCompany.region ? '#FFC107' : '#58A6FF'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </InfoCard>
        </div>
    );
};

// --- NEW MTTR AVERAGE TAB ---
const MttrAverageTab: React.FC = () => {
    const { ourCompany, allCompanies } = mttrBenchmarkingData;
    const [selectedSectors, setSelectedSectors] = useState<string[]>(['52']);

    const handleSectorChange = (sectorCode: string) => {
        setSelectedSectors(prev =>
            prev.includes(sectorCode)
                ? prev.filter(s => s !== sectorCode)
                : [...prev, sectorCode]
        );
    };

    const filteredPeers = useMemo(() => {
        const peers = allCompanies.filter(c => c.id !== 'this-company');
        if (selectedSectors.length === 0) {
            return peers;
        }
        return peers.filter(c => selectedSectors.includes(c.sector));
    }, [selectedSectors, allCompanies]);

    const regionOrder = ['APAC', 'LATAM', 'USA', 'EMEA'];

    const avgMttrByRegion = useMemo(() => {
        const regionData: { [key: string]: { total: number, count: number } } = {};
        [...filteredPeers, ourCompany].forEach(c => {
            if (!regionData[c.region]) {
                regionData[c.region] = { total: 0, count: 0 };
            }
            regionData[c.region].total += c.mttrAverage;
            regionData[c.region].count += 1;
        });
        return regionOrder.map(region => ({
            name: region,
            'Average MTTR (hrs)': regionData[region] ? regionData[region].total / regionData[region].count : 0
        }));
    }, [filteredPeers, ourCompany]);

    const MttrChartLegend: React.FC = () => (
        <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
            <strong className="text-brand-secondary block mb-2">Chart Legend:</strong>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <strong className="text-brand-secondary">X-Axis (MTTR Average):</strong>
                    <p>The average Mean Time to Recover from an incident, in hours. Lower values are better.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Y-Axis (Region):</strong>
                    <p>The geographical region where the company primarily operates.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Bubble Size (Company Size):</strong>
                    <p>The size of the bubble corresponds to the number of employees in the company.</p>
                </div>
                 <div>
                    <strong className="text-brand-secondary">Bubble Color:</strong>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></div> Your Company</div>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-brand-primary mr-2"></div> Peer Companies</div>
                </div>
            </div>
        </div>
    );

    const MttrCustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data: MttrBenchmarkCompany = payload[0].payload;
            return (
                <div className="bg-brand-bg border border-brand-border rounded-lg p-3 text-sm text-brand-secondary shadow-lg">
                    <p className="font-bold">{data.name}</p>
                    <p><strong>MTTR Average:</strong> {data.mttrAverage} hours</p>
                    <p><strong>Region:</strong> {data.region}</p>
                    <p><strong>Sector:</strong> {naicsSectors[data.sector]}</p>
                    <p><strong>Company Size:</strong> {data.size.toLocaleString()} employees</p>
                    <p><strong>Budget:</strong> ${Math.round(data.budget).toLocaleString()}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            <InfoCard title={mttrAverageCardData.title} description={mttrAverageCardData.description}>
                <div className="text-center">
                    <p className="text-6xl font-bold text-yellow-400">{mttrAverageCardData.value}<span className="text-4xl text-brand-muted"> hrs</span></p>
                    <p className="text-brand-muted">(Lower is Better)</p>
                </div>
            </InfoCard>

             <InfoCard title="MTTR Average Benchmarking" description="Visualize your company's MTTR in relation to peers. Use the filters to refine the peer group based on industry sectors.">
                <div className="mb-4">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Filter by Industry Sector (NAICS):</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {Object.entries(naicsSectors).map(([code, name]) => (
                             <label key={code} className="flex items-center space-x-2 text-sm cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                    checked={selectedSectors.includes(code)}
                                    onChange={() => handleSectorChange(code)}
                                />
                                <span className="text-brand-secondary">{name}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis type="number" dataKey="mttrAverage" name="MTTR Average (hrs)" stroke="#8B949E" domain={[0, 100]} label={{ value: 'MTTR Average in Hours (1-100)', position: 'insideBottom', offset: -15, fill: '#8B949E' }} />
                        <YAxis type="category" dataKey="region" name="Region" stroke="#8B949E" domain={regionOrder} />
                        <ZAxis type="number" dataKey="size" name="Company Size" range={[400, 2500]} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<MttrCustomTooltip />} />
                        <Scatter name="Peers" data={filteredPeers} fill="#58A6FF" shape="circle" />
                        <Scatter name="Your Company" data={[ourCompany]} fill="#FFC107" shape="circle" />
                    </ScatterChart>
                </ResponsiveContainer>
                <MttrChartLegend />
            </InfoCard>

            <InfoCard title="Average MTTR Value by Region" description="Comparison of the average MTTR for companies within each geographical region, based on the selected filters.">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={avgMttrByRegion}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="name" stroke="#8B949E" />
                        <YAxis stroke="#8B949E" domain={[0, 80]} label={{ value: 'Hours', angle: -90, position: 'insideLeft', fill: '#8B949E' }}/>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#161B22',
                                borderColor: '#30363D'
                            }}
                            labelStyle={{ color: '#C9D1D9' }}
                            itemStyle={{ color: '#C9D1D9' }}
                            cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                            formatter={(value: number) => `${value.toFixed(2)} hours`}
                        />
                        <Bar dataKey="Average MTTR (hrs)" name="Average MTTR (hrs)" >
                            {avgMttrByRegion.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.name === ourCompany.region ? '#FFC107' : '#58A6FF'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </InfoCard>
        </div>
    );
};

// --- NEW MTTD AVERAGE TAB ---
const MttdAverageTab: React.FC = () => {
    const { ourCompany, allCompanies } = mttdBenchmarkingData;
    const [selectedSectors, setSelectedSectors] = useState<string[]>(['52']);

    const handleSectorChange = (sectorCode: string) => {
        setSelectedSectors(prev =>
            prev.includes(sectorCode)
                ? prev.filter(s => s !== sectorCode)
                : [...prev, sectorCode]
        );
    };

    const filteredPeers = useMemo(() => {
        const peers = allCompanies.filter(c => c.id !== 'this-company');
        if (selectedSectors.length === 0) {
            return peers;
        }
        return peers.filter(c => selectedSectors.includes(c.sector));
    }, [selectedSectors, allCompanies]);

    const regionOrder = ['APAC', 'LATAM', 'USA', 'EMEA'];

    const avgMttdByRegion = useMemo(() => {
        const regionData: { [key: string]: { total: number, count: number } } = {};
        [...filteredPeers, ourCompany].forEach(c => {
            if (!regionData[c.region]) {
                regionData[c.region] = { total: 0, count: 0 };
            }
            regionData[c.region].total += c.mttdAverage;
            regionData[c.region].count += 1;
        });
        return regionOrder.map(region => ({
            name: region,
            'Average MTTD (mins)': regionData[region] ? regionData[region].total / regionData[region].count : 0
        }));
    }, [filteredPeers, ourCompany]);

    const MttdChartLegend: React.FC = () => (
        <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
            <strong className="text-brand-secondary block mb-2">Chart Legend:</strong>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <strong className="text-brand-secondary">X-Axis (MTTD Average):</strong>
                    <p>The average Mean Time to Detect for an incident, in minutes. Lower values are better.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Y-Axis (Region):</strong>
                    <p>The geographical region where the company primarily operates.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Bubble Size (Company Size):</strong>
                    <p>The size of the bubble corresponds to the number of employees in the company.</p>
                </div>
                 <div>
                    <strong className="text-brand-secondary">Bubble Color:</strong>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></div> Your Company</div>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-brand-primary mr-2"></div> Peer Companies</div>
                </div>
            </div>
        </div>
    );

    const MttdCustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data: MttdBenchmarkCompany = payload[0].payload;
            return (
                <div className="bg-brand-bg border border-brand-border rounded-lg p-3 text-sm text-brand-secondary shadow-lg">
                    <p className="font-bold">{data.name}</p>
                    <p><strong>MTTD Average:</strong> {data.mttdAverage} minutes</p>
                    <p><strong>Region:</strong> {data.region}</p>
                    <p><strong>Sector:</strong> {naicsSectors[data.sector]}</p>
                    <p><strong>Company Size:</strong> {data.size.toLocaleString()} employees</p>
                    <p><strong>Budget:</strong> ${Math.round(data.budget).toLocaleString()}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            <InfoCard title={mttdAverageCardData.title} description={mttdAverageCardData.description}>
                <div className="text-center">
                    <p className="text-6xl font-bold text-yellow-400">{mttdAverageCardData.value}<span className="text-4xl text-brand-muted"> mins</span></p>
                    <p className="text-brand-muted">(Lower is Better)</p>
                </div>
            </InfoCard>

             <InfoCard title="MTTD Average Benchmarking" description="Visualize your company's MTTD in relation to peers. Use the filters to refine the peer group based on industry sectors.">
                <div className="mb-4">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Filter by Industry Sector (NAICS):</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {Object.entries(naicsSectors).map(([code, name]) => (
                             <label key={code} className="flex items-center space-x-2 text-sm cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                    checked={selectedSectors.includes(code)}
                                    onChange={() => handleSectorChange(code)}
                                />
                                <span className="text-brand-secondary">{name}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis type="number" dataKey="mttdAverage" name="MTTD Average (mins)" stroke="#8B949E" domain={[0, 100]} label={{ value: 'MTTD Average in Minutes (0-100)', position: 'insideBottom', offset: -15, fill: '#8B949E' }} />
                        <YAxis type="category" dataKey="region" name="Region" stroke="#8B949E" domain={regionOrder} />
                        <ZAxis type="number" dataKey="size" name="Company Size" range={[400, 2500]} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<MttdCustomTooltip />} />
                        <Scatter name="Peers" data={filteredPeers} fill="#58A6FF" shape="circle" />
                        <Scatter name="Your Company" data={[ourCompany]} fill="#FFC107" shape="circle" />
                    </ScatterChart>
                </ResponsiveContainer>
                <MttdChartLegend />
            </InfoCard>

            <InfoCard title="Average MTTD Value by Region" description="Comparison of the average MTTD for companies within each geographical region, based on the selected filters.">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={avgMttdByRegion}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="name" stroke="#8B949E" />
                        <YAxis stroke="#8B949E" domain={[0, 100]} label={{ value: 'Minutes', angle: -90, position: 'insideLeft', fill: '#8B949E' }}/>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#161B22',
                                borderColor: '#30363D'
                            }}
                            labelStyle={{ color: '#C9D1D9' }}
                            itemStyle={{ color: '#C9D1D9' }}
                            cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                            formatter={(value: number) => `${value.toFixed(2)} minutes`}
                        />
                        <Bar dataKey="Average MTTD (mins)" name="Average MTTD (mins)" >
                            {avgMttdByRegion.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.name === ourCompany.region ? '#FFC107' : '#58A6FF'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </InfoCard>
        </div>
    );
};

// --- NEW CRITICAL VULNERABILITIES TAB ---
const CriticalVulnerabilitiesTab: React.FC = () => {
    const { ourCompany, allCompanies } = criticalVulnerabilitiesBenchmarkingData;
    const [selectedSectors, setSelectedSectors] = useState<string[]>(['52']);

    const handleSectorChange = (sectorCode: string) => {
        setSelectedSectors(prev =>
            prev.includes(sectorCode)
                ? prev.filter(s => s !== sectorCode)
                : [...prev, sectorCode]
        );
    };

    const filteredPeers = useMemo(() => {
        const peers = allCompanies.filter(c => c.id !== 'this-company');
        if (selectedSectors.length === 0) {
            return peers;
        }
        return peers.filter(c => selectedSectors.includes(c.sector));
    }, [selectedSectors, allCompanies]);

    const regionOrder = ['APAC', 'LATAM', 'USA', 'EMEA'];

    const avgVulnsByRegion = useMemo(() => {
        const regionData: { [key: string]: { total: number, count: number } } = {};
        [...filteredPeers, ourCompany].forEach(c => {
            if (!regionData[c.region]) {
                regionData[c.region] = { total: 0, count: 0 };
            }
            regionData[c.region].total += c.criticalVulnerabilities;
            regionData[c.region].count += 1;
        });
        return regionOrder.map(region => ({
            name: region,
            'Average Vulnerabilities': regionData[region] ? regionData[region].total / regionData[region].count : 0
        }));
    }, [filteredPeers, ourCompany]);

    const VulnsChartLegend: React.FC = () => (
        <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
            <strong className="text-brand-secondary block mb-2">Chart Legend:</strong>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <strong className="text-brand-secondary">X-Axis (Critical Vulnerabilities):</strong>
                    <p>The number of open, critical-rated vulnerabilities (e.g., CVSS 9.0+). Lower values are better.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Y-Axis (Region):</strong>
                    <p>The geographical region where the company primarily operates.</p>
                </div>
                <div>
                    <strong className="text-brand-secondary">Bubble Size (Company Size):</strong>
                    <p>The size of the bubble corresponds to the number of employees in the company.</p>
                </div>
                 <div>
                    <strong className="text-brand-secondary">Bubble Color:</strong>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></div> Your Company</div>
                     <div className="flex items-center mt-1"><div className="w-3 h-3 rounded-full bg-brand-primary mr-2"></div> Peer Companies</div>
                </div>
            </div>
        </div>
    );

    const VulnsCustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data: CriticalVulnerabilitiesBenchmarkCompany = payload[0].payload;
            return (
                <div className="bg-brand-bg border border-brand-border rounded-lg p-3 text-sm text-brand-secondary shadow-lg">
                    <p className="font-bold">{data.name}</p>
                    <p><strong>Critical Vulnerabilities:</strong> {data.criticalVulnerabilities}</p>
                    <p><strong>Region:</strong> {data.region}</p>
                    <p><strong>Sector:</strong> {naicsSectors[data.sector]}</p>
                    <p><strong>Company Size:</strong> {data.size.toLocaleString()} employees</p>
                    <p><strong>Budget:</strong> ${Math.round(data.budget).toLocaleString()}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            <InfoCard title={criticalVulnerabilitiesCardData.title} description={criticalVulnerabilitiesCardData.description}>
                <div className="text-center">
                    <p className="text-6xl font-bold text-yellow-400">{criticalVulnerabilitiesCardData.value}</p>
                    <p className="text-brand-muted">(Lower is Better)</p>
                </div>
            </InfoCard>

             <InfoCard title="Critical Vulnerabilities Benchmarking" description="Visualize your company's critical vulnerability count in relation to peers. Use the filters to refine the peer group.">
                <div className="mb-4">
                    <h4 className="text-md font-semibold text-brand-secondary mb-2">Filter by Industry Sector (NAICS):</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {Object.entries(naicsSectors).map(([code, name]) => (
                             <label key={code} className="flex items-center space-x-2 text-sm cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                    checked={selectedSectors.includes(code)}
                                    onChange={() => handleSectorChange(code)}
                                />
                                <span className="text-brand-secondary">{name}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis type="number" dataKey="criticalVulnerabilities" name="Critical Vulnerabilities" stroke="#8B949E" domain={[0, 100]} label={{ value: 'Number of Critical Vulnerabilities (0-100)', position: 'insideBottom', offset: -15, fill: '#8B949E' }} />
                        <YAxis type="category" dataKey="region" name="Region" stroke="#8B949E" domain={regionOrder} />
                        <ZAxis type="number" dataKey="size" name="Company Size" range={[400, 2500]} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<VulnsCustomTooltip />} />
                        <Scatter name="Peers" data={filteredPeers} fill="#58A6FF" shape="circle" />
                        <Scatter name="Your Company" data={[ourCompany]} fill="#FFC107" shape="circle" />
                    </ScatterChart>
                </ResponsiveContainer>
                <VulnsChartLegend />
            </InfoCard>

            <InfoCard title="Average Critical Vulnerabilities by Region" description="Comparison of the average number of critical vulnerabilities for companies within each geographical region, based on the selected filters.">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={avgVulnsByRegion}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="name" stroke="#8B949E" />
                        <YAxis stroke="#8B949E" domain={[0, 100]} label={{ value: 'Count', angle: -90, position: 'insideLeft', fill: '#8B949E' }}/>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#161B22',
                                borderColor: '#30363D'
                            }}
                            labelStyle={{ color: '#C9D1D9' }}
                            itemStyle={{ color: '#C9D1D9' }}
                            cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                            formatter={(value: number) => `${value.toFixed(2)} vulnerabilities`}
                        />
                        <Bar dataKey="Average Vulnerabilities" name="Average Vulnerabilities" >
                            {avgVulnsByRegion.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.name === ourCompany.region ? '#FFC107' : '#58A6FF'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </InfoCard>
        </div>
    );
};


const Benchmarking: React.FC = () => {
    const tabs = [
        { label: 'Threat Scoring', content: <PeerGroupTab /> },
        { label: 'Number of Cyber Attacks', content: <CyberAttacksTab /> },
        { label: 'Number of High-Impact Incidents', content: <HighImpactIncidentsTab /> },
        { label: 'MTTR Average', content: <MttrAverageTab /> },
        { label: 'MTTD Average', content: <MttdAverageTab /> },
        { label: 'Number of Critical Vulnerabilities', content: <CriticalVulnerabilitiesTab /> },
    ];
    
    return (
        <div className="space-y-6">
            <Breadcrumbs path={['Home', 'Benchmarking']} />
            <h1 className="text-2xl font-bold text-brand-secondary mb-2">Benchmarking</h1>
            <p className="text-brand-muted -mt-1 mb-6">Compare your cybersecurity posture against industry peers by sector, region, and size.</p>
            <TabbedContent tabs={tabs} />
        </div>
    );
};

export default Benchmarking;
