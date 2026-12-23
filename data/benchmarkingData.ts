
export interface BenchmarkCompany {
  id: string;
  name: string;
  region: 'EMEA' | 'USA' | 'LATAM' | 'APAC';
  sector: string; // NAICS Code
  size: number; // 1500, 3000, 5000, 10000
  threatScore: number; // 1-100
  budget: number; 
}

export const naicsSectors: { [key: string]: string } = {
    '22': 'Utilities',
    '31-33': 'Manufacturing',
    '44-45': 'Retail Trade',
    '51': 'Information',
    '52': 'Finance and Insurance',
    '54': 'Professional, Scientific, and Technical Services',
    '62': 'Health Care and Social Assistance',
};

const ourCompany: BenchmarkCompany = {
    id: 'this-company',
    name: 'Home Client',
    region: 'EMEA',
    sector: '52',
    size: 1500,
    threatScore: 65,
    budget: 950000,
};

const generatePeerCompanies = (count: number): BenchmarkCompany[] => {
    const companies: BenchmarkCompany[] = [];
    const regions: ('EMEA' | 'USA' | 'LATAM' | 'APAC')[] = ['EMEA', 'USA', 'LATAM', 'APAC'];
    const sectors = Object.keys(naicsSectors);
    const sizes = [1500, 3000, 5000, 10000];

    for (let i = 0; i < count; i++) {
        const region = regions[i % regions.length];
        const sector = sectors[i % sectors.length];
        const size = sizes[i % sizes.length];
        
        let scoreBaseline = 50;
        if (sector === '52') scoreBaseline = 60; // Finance is higher risk
        if (sector === '62') scoreBaseline = 55; // Healthcare
        if (size > 3000) scoreBaseline += 5;
        if (region === 'USA') scoreBaseline += 3;
        
        const threatScore = Math.floor(scoreBaseline + (Math.random() * 30 - 15));
        
        companies.push({
            id: `peer-${i + 1}`,
            name: `Peer Company ${i + 1}`,
            region,
            sector,
            size,
            threatScore: Math.max(20, Math.min(95, threatScore)), // Clamp score between 20-95
            budget: size * 500 + Math.random() * 500000,
        });
    }
    return companies;
};

const allCompanies: BenchmarkCompany[] = [ourCompany, ...generatePeerCompanies(60)];

export const benchmarkingData = {
    ourCompany,
    allCompanies,
};

// --- NEW DATA FOR CYBER ATTACKS TAB ---

export interface AttackBenchmarkCompany {
  id: string;
  name: string;
  region: 'EMEA' | 'USA' | 'LATAM' | 'APAC';
  sector: string; // NAICS Code
  size: number; // 1500, 3000, 5000, 10000
  cyberThreatCampaigns: number; // 1-100
  budget: number; 
}

export const cyberThreatCampaignsCardData = {
  title: 'Cyber Threat Campaigns Score',
  value: '78',
  description: 'This value represents the volume and sophistication of cyber threat campaigns targeting the organization. A higher value indicates a greater number of targeted attacks, reflecting a heightened threat landscape for the company and increased pressure on defensive capabilities.'
};

const ourCompanyAttackBenchmark: AttackBenchmarkCompany = {
    id: 'this-company',
    name: 'Home Client',
    region: 'EMEA',
    sector: '52',
    size: 1500,
    cyberThreatCampaigns: 78,
    budget: 950000,
};

const generateAttackPeerCompanies = (count: number): AttackBenchmarkCompany[] => {
    const companies: AttackBenchmarkCompany[] = [];
    const regions: ('EMEA' | 'USA' | 'LATAM' | 'APAC')[] = ['EMEA', 'USA', 'LATAM', 'APAC'];
    const sectors = Object.keys(naicsSectors);
    const sizes = [1500, 3000, 5000, 10000];

    for (let i = 0; i < count; i++) {
        const region = regions[i % regions.length];
        const sector = sectors[i % sectors.length];
        const size = sizes[i % sizes.length];
        
        let scoreBaseline = 45;
        if (sector === '52') scoreBaseline = 70; // Finance is higher risk
        if (sector === '51') scoreBaseline = 65; // Information
        if (size > 5000) scoreBaseline += 10;
        if (region === 'USA') scoreBaseline += 5;
        
        const cyberThreatCampaigns = Math.floor(scoreBaseline + (Math.random() * 20 - 10));
        
        companies.push({
            id: `peer-attack-${i + 1}`,
            name: `Peer Company ${i + 1}`,
            region,
            sector,
            size,
            cyberThreatCampaigns: Math.max(25, Math.min(98, cyberThreatCampaigns)), // Clamp score
            budget: size * 550 + Math.random() * 400000,
        });
    }
    return companies;
};

const allCompaniesAttackBenchmark: AttackBenchmarkCompany[] = [ourCompanyAttackBenchmark, ...generateAttackPeerCompanies(80)];

export const attackBenchmarkingData = {
    ourCompany: ourCompanyAttackBenchmark,
    allCompanies: allCompaniesAttackBenchmark,
};


// --- NEW DATA FOR HIGH-IMPACT INCIDENTS TAB ---

export interface HighImpactIncidentsBenchmarkCompany {
  id: string;
  name: string;
  region: 'EMEA' | 'USA' | 'LATAM' | 'APAC';
  sector: string; // NAICS Code
  size: number; // 1500, 3000, 5000, 10000
  highImpactIncidents: number; // 1-100
  budget: number;
}

export const highImpactIncidentsCardData = {
  title: 'High-Impact Incidents Score',
  value: '42',
  description: 'This score reflects the normalized number of high-impact security incidents (e.g., ransomware, data breaches, major outages) the organization has experienced relative to its peers. A lower score is better, indicating fewer disruptive incidents.'
};

const ourCompanyHighImpactIncidentsBenchmark: HighImpactIncidentsBenchmarkCompany = {
    id: 'this-company',
    name: 'Home Client',
    region: 'EMEA',
    sector: '52',
    size: 1500,
    highImpactIncidents: 42,
    budget: 950000,
};

const generateHighImpactIncidentsPeerCompanies = (count: number): HighImpactIncidentsBenchmarkCompany[] => {
    const companies: HighImpactIncidentsBenchmarkCompany[] = [];
    const regions: ('EMEA' | 'USA' | 'LATAM' | 'APAC')[] = ['EMEA', 'USA', 'LATAM', 'APAC'];
    const sectors = Object.keys(naicsSectors);
    const sizes = [1500, 3000, 5000, 10000];

    for (let i = 0; i < count; i++) {
        const region = regions[i % regions.length];
        const sector = sectors[i % sectors.length];
        const size = sizes[i % sizes.length];

        let scoreBaseline = 50;
        if (sector === '52') scoreBaseline = 35; // Finance has better controls, fewer incidents
        if (sector === '62') scoreBaseline = 60; // Healthcare is heavily targeted
        if (size > 5000) scoreBaseline += 5;
        if (region === 'USA') scoreBaseline -= 5; // Assume better maturity

        const highImpactIncidents = Math.floor(scoreBaseline + (Math.random() * 30 - 15));

        companies.push({
            id: `peer-incident-${i + 1}`,
            name: `Peer Company ${i + 1}`,
            region,
            sector,
            size,
            highImpactIncidents: Math.max(10, Math.min(90, highImpactIncidents)), // Clamp score
            budget: size * 600 + Math.random() * 600000,
        });
    }
    return companies;
};

const allCompaniesHighImpactIncidentsBenchmark: HighImpactIncidentsBenchmarkCompany[] = [ourCompanyHighImpactIncidentsBenchmark, ...generateHighImpactIncidentsPeerCompanies(90)];

export const highImpactIncidentsBenchmarkingData = {
    ourCompany: ourCompanyHighImpactIncidentsBenchmark,
    allCompanies: allCompaniesHighImpactIncidentsBenchmark,
};


// --- NEW DATA FOR MTTR AVERAGE TAB ---

export interface MttrBenchmarkCompany {
  id: string;
  name: string;
  region: 'EMEA' | 'USA' | 'LATAM' | 'APAC';
  sector: string; // NAICS Code
  size: number; // 1500, 3000, 5000, 10000
  mttrAverage: number; // in hours, 1-100
  budget: number;
}

export const mttrAverageCardData = {
  title: 'MTTR Average (Hours)',
  value: '18',
  description: 'This score represents the average Mean Time to Recover (MTTR) from security incidents, measured in hours. A lower score is better, indicating a faster and more efficient incident response capability compared to peers.'
};

const ourCompanyMttrBenchmark: MttrBenchmarkCompany = {
    id: 'this-company',
    name: 'Home Client',
    region: 'EMEA',
    sector: '52',
    size: 1500,
    mttrAverage: 18,
    budget: 950000,
};

const generateMttrPeerCompanies = (count: number): MttrBenchmarkCompany[] => {
    const companies: MttrBenchmarkCompany[] = [];
    const regions: ('EMEA' | 'USA' | 'LATAM' | 'APAC')[] = ['EMEA', 'USA', 'LATAM', 'APAC'];
    const sectors = Object.keys(naicsSectors);
    const sizes = [1500, 3000, 5000, 10000];

    for (let i = 0; i < count; i++) {
        const region = regions[i % regions.length];
        const sector = sectors[i % sectors.length];
        const size = sizes[i % sizes.length];

        let scoreBaseline = 45; // hours
        if (sector === '52') scoreBaseline = 25; // Finance has better MTTR
        if (sector === '51') scoreBaseline = 35; // Information/Tech also good
        if (size > 5000) scoreBaseline -= 5; // Larger companies are more mature
        if (region === 'USA') scoreBaseline -= 5; // Assume better maturity
        if (region === 'LATAM') scoreBaseline += 10;

        const mttrAverage = Math.floor(scoreBaseline + (Math.random() * 20 - 10));

        companies.push({
            id: `peer-mttr-${i + 1}`,
            name: `Peer Company ${i + 1}`,
            region,
            sector,
            size,
            mttrAverage: Math.max(10, Math.min(80, mttrAverage)), // Clamp score
            budget: size * 580 + Math.random() * 550000,
        });
    }
    return companies;
};

const allCompaniesMttrBenchmark: MttrBenchmarkCompany[] = [ourCompanyMttrBenchmark, ...generateMttrPeerCompanies(100)];

export const mttrBenchmarkingData = {
    ourCompany: ourCompanyMttrBenchmark,
    allCompanies: allCompaniesMttrBenchmark,
};

// --- NEW DATA FOR MTTD AVERAGE TAB ---

export interface MttdBenchmarkCompany {
  id: string;
  name: string;
  region: 'EMEA' | 'USA' | 'LATAM' | 'APAC';
  sector: string; // NAICS Code
  size: number; // 1500, 3000, 5000, 10000
  mttdAverage: number; // in minutes, 1-100
  budget: number;
}

export const mttdAverageCardData = {
  title: 'MTTD Average (Minutes)',
  value: '35',
  description: 'This score represents the average Mean Time to Detect (MTTD) for security incidents, measured in minutes. A lower score is better, indicating a faster ability to identify threats upon their occurrence.'
};

const ourCompanyMttdBenchmark: MttdBenchmarkCompany = {
    id: 'this-company',
    name: 'Home Client',
    region: 'EMEA',
    sector: '52',
    size: 1500,
    mttdAverage: 35,
    budget: 950000,
};

const generateMttdPeerCompanies = (count: number): MttdBenchmarkCompany[] => {
    const companies: MttdBenchmarkCompany[] = [];
    const regions: ('EMEA' | 'USA' | 'LATAM' | 'APAC')[] = ['EMEA', 'USA', 'LATAM', 'APAC'];
    const sectors = Object.keys(naicsSectors);
    const sizes = [1500, 3000, 5000, 10000];

    for (let i = 0; i < count; i++) {
        const region = regions[i % regions.length];
        const sector = sectors[i % sectors.length];
        const size = sizes[i % sizes.length];

        let scoreBaseline = 60; // minutes
        if (sector === '52') scoreBaseline = 40; // Finance has better MTTD
        if (sector === '51') scoreBaseline = 50; // Information/Tech also good
        if (size > 5000) scoreBaseline -= 10; // Larger companies have better SOCs
        if (region === 'USA') scoreBaseline -= 5; 
        if (region === 'LATAM') scoreBaseline += 15;

        const mttdAverage = Math.floor(scoreBaseline + (Math.random() * 30 - 15));

        companies.push({
            id: `peer-mttd-${i + 1}`,
            name: `Peer Company ${i + 1}`,
            region,
            sector,
            size,
            mttdAverage: Math.max(15, Math.min(100, mttdAverage)), // Clamp score
            budget: size * 570 + Math.random() * 520000,
        });
    }
    return companies;
};

const allCompaniesMttdBenchmark: MttdBenchmarkCompany[] = [ourCompanyMttdBenchmark, ...generateMttdPeerCompanies(110)];

export const mttdBenchmarkingData = {
    ourCompany: ourCompanyMttdBenchmark,
    allCompanies: allCompaniesMttdBenchmark,
};

// --- NEW DATA FOR CRITICAL VULNERABILITIES TAB ---

export interface CriticalVulnerabilitiesBenchmarkCompany {
  id: string;
  name: string;
  region: 'EMEA' | 'USA' | 'LATAM' | 'APAC';
  sector: string; // NAICS Code
  size: number; // 1500, 3000, 5000, 10000
  criticalVulnerabilities: number; // 1-100
  budget: number;
}

export const criticalVulnerabilitiesCardData = {
  title: 'Number of Critical Vulnerabilities',
  value: '28',
  description: 'This score represents the number of open, critical-rated vulnerabilities (e.g., CVSS 9.0+) on the attack surface. A lower number indicates more effective and timely patch management and a stronger security posture.'
};

const ourCompanyCriticalVulnerabilitiesBenchmark: CriticalVulnerabilitiesBenchmarkCompany = {
    id: 'this-company',
    name: 'Home Client',
    region: 'EMEA',
    sector: '52',
    size: 1500,
    criticalVulnerabilities: 28,
    budget: 950000,
};

const generateCriticalVulnerabilitiesPeerCompanies = (count: number): CriticalVulnerabilitiesBenchmarkCompany[] => {
    const companies: CriticalVulnerabilitiesBenchmarkCompany[] = [];
    const regions: ('EMEA' | 'USA' | 'LATAM' | 'APAC')[] = ['EMEA', 'USA', 'LATAM', 'APAC'];
    const sectors = Object.keys(naicsSectors);
    const sizes = [1500, 3000, 5000, 10000];

    for (let i = 0; i < count; i++) {
        const region = regions[i % regions.length];
        const sector = sectors[i % sectors.length];
        const size = sizes[i % sizes.length];

        let scoreBaseline = 40; // number of vulns
        if (sector === '52') scoreBaseline = 25; // Finance has better VM
        if (sector === '62') scoreBaseline = 55; // Healthcare is worse
        if (size < 3000) scoreBaseline += 10;
        if (region === 'LATAM') scoreBaseline += 15;

        const criticalVulnerabilities = Math.floor(scoreBaseline + (Math.random() * 20 - 10));

        companies.push({
            id: `peer-vuln-${i + 1}`,
            name: `Peer Company ${i + 1}`,
            region,
            sector,
            size,
            criticalVulnerabilities: Math.max(5, Math.min(80, criticalVulnerabilities)),
            budget: size * 620 + Math.random() * 650000
        });
    }
    return companies;
};

const allCompaniesCriticalVulnerabilitiesBenchmark: CriticalVulnerabilitiesBenchmarkCompany[] = [ourCompanyCriticalVulnerabilitiesBenchmark, ...generateCriticalVulnerabilitiesPeerCompanies(120)];

export const criticalVulnerabilitiesBenchmarkingData = {
    ourCompany: ourCompanyCriticalVulnerabilitiesBenchmark,
    allCompanies: allCompaniesCriticalVulnerabilitiesBenchmark,
};