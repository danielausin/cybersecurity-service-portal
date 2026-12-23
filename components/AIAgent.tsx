import React, { useState, FormEvent, ChangeEvent } from 'react';
import { GoogleGenAI } from "@google/genai";

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

type Tab = 'benchmarking' | 'internal' | 'proactive';

interface AIAgentProps {
    onClose: () => void;
}

const AIAgent: React.FC<AIAgentProps> = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState<Tab>('benchmarking');
    const [formData, setFormData] = useState({
        benchmarking: { industry: 'finance', geography: 'Europe', companySize: 1500, breachType: 'phishing', recordsLost: 50000 },
        internal: {
            detectionHours: 100, staffCost: 75, toolsCost: 5000, forensicsCost: 20000,
            remediationHours: 250, acquisitionsCost: 15000, crisisMgmtCost: 10000,
            revenuePerHour: 30000, downtimeHours: 24, affectedEmployees: 200, employeeCost: 40, customerChurn: 2,
            fines: 50000, notificationCost: 25000, insuranceIncrease: 10000
        },
        proactive: { application: 'eCommerce', scenario: 'Ransomware', rto: 24, context: 'Critical customer database hosted on GCP, protected by Crowdstrike EDR.' }
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<string>('');

    const handleInputChange = (tab: Tab, field: string, value: string | number) => {
        setFormData(prev => ({
            ...prev,
            [tab]: { ...prev[tab], [field]: value }
        }));
    };

    const generatePrompt = () => {
        switch (activeTab) {
            case 'benchmarking':
                const { industry, geography, companySize, breachType, recordsLost } = formData.benchmarking;
                return `
                    You are an AI financial analyst specializing in cybersecurity incident costs.
                    Using the Benchmarking Method based on industry standards (like the IBM 'Cost of a Data Breach' report), provide a high-level estimate for a data breach.
                    
                    **User Data:**
                    - Industry: ${industry}
                    - Geography: ${geography}
                    - Company Size: ${companySize} employees
                    - Type of Breach: ${breachType}
                    - Number of Records Lost: ${recordsLost}

                    **Instructions:**
                    1. Find a relevant "average cost per record lost" based on the provided industry and geography. State the value you are using and its likely source.
                    2. Calculate the estimated total cost by multiplying the cost per record by the number of records lost.
                    3. Provide a brief explanation of the pros and cons of this method.
                    4. Format the output as clean, readable markdown with the final estimate clearly highlighted.
                `;
            case 'internal':
                 const { detectionHours, staffCost, toolsCost, forensicsCost, remediationHours, acquisitionsCost, crisisMgmtCost, revenuePerHour, downtimeHours, affectedEmployees, employeeCost, customerChurn, fines, notificationCost, insuranceIncrease } = formData.internal;
                return `
                    You are an AI financial analyst specializing in cybersecurity incident costs.
                    Using the Internal Cost Method, calculate the total potential financial loss based on the detailed breakdown provided by the user.

                    **User Data:**

                    **1. Detection and Escalation:**
                    - Internal Team Hours: ${detectionHours}
                    - Average Hourly Staff Cost: $${staffCost}
                    - Tools & Services Cost for Investigation: $${toolsCost}
                    - External Forensics Cost: $${forensicsCost}

                    **2. Response and Remediation:**
                    - Remediation Hours (Overtime, etc.): ${remediationHours}
                    - New Acquisitions (Software/Hardware): $${acquisitionsCost}
                    - Crisis Management (Consultants, PR): $${crisisMgmtCost}

                    **3. Revenue and Business Loss:**
                    - Average Revenue per Hour: $${revenuePerHour}
                    - Downtime Hours: ${downtimeHours}
                    - Number of Affected Employees (unable to work): ${affectedEmployees}
                    - Average Employee Hourly Cost: $${employeeCost}
                    - Estimated Customer Churn: ${customerChurn}%

                    **4. Post-Breach Costs:**
                    - Legal & Regulatory Fines: $${fines}
                    - Notification & Victim Services: $${notificationCost}
                    - Insurance Premium Increase (Annual): $${insuranceIncrease}

                    **Instructions:**
                    1. Calculate the subtotal for each of the four main categories. Show your calculations (e.g., Detection Hours * Staff Cost).
                    2. For "Revenue & Business Loss," calculate both "Deferred Revenue" and "Productivity Loss" and add them to the category subtotal. Note that customer churn is a factor but should not be added to the total unless you can provide a clear model for it. Mention it as a qualitative or long-term cost.
                    3. Sum the four category subtotals to get the final "Total Estimated Cost."
                    4. Present the results in a clean, readable markdown table or list format, with the final total clearly highlighted.
                `;
            case 'proactive':
                 const { application, scenario, rto, context } = formData.proactive;
                return `
                    You are an AI financial analyst specializing in cybersecurity incident costs.
                    Using the Proactive Projection Method, create a projected average cost for a simulated cyber attack scenario.

                    **User Data:**
                    - Critical Application: ${application}
                    - Attack Scenario: ${scenario}
                    - Recovery Time Objective (RTO): ${rto} hours
                    - Additional Context: ${context}

                    **Instructions:**
                    1. Based on the scenario and application, describe a plausible attack chain.
                    2. For the given RTO of ${rto} hours, estimate the costs for each of the 4 categories:
                       - Detection and Escalation
                       - Response and Remediation
                       - Revenue and Business Loss (Downtime)
                       - Post-Breach Costs
                    3. Explain your reasoning for each cost estimation, making reasonable assumptions where necessary (e.g., number of staff involved, potential fines for a financial company in Europe).
                    4. Calculate and present the "Projected Average Cost" for this single scenario.
                    5. Format the output as clean, readable markdown, with the final projection clearly highlighted.
                `;
            default: return '';
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = generatePrompt();
            
            // @google/genai: Use gemini-3-pro-preview for complex text tasks.
            const response = await ai.models.generateContent({
                model: 'gemini-3-pro-preview',
                contents: prompt,
            });
            
            // @google/genai: Use the .text property to get the response text, not text().
            setResult(response.text);

        } catch (err) {
            console.error(err);
            setError("An error occurred while communicating with the AI. Please check your configuration and try again.");
        } finally {
            setLoading(false);
        }
    };
    
    const renderContent = () => {
        const commonInputClass = "w-full p-2 bg-brand-bg border border-brand-border rounded-md focus:ring-2 focus:ring-brand-primary focus:outline-none";
        const commonSelectClass = `appearance-none ${commonInputClass}`;

        switch (activeTab) {
            case 'benchmarking':
                return (
                    <div className="space-y-4 text-sm">
                        <p className="text-brand-muted">This method provides a high-level estimate by comparing your situation to industry benchmarks, ideal for initial reports.</p>
                        <div>
                            <label className="block text-brand-muted mb-1">Industry</label>
                            <select value={formData.benchmarking.industry} onChange={(e) => handleInputChange('benchmarking', 'industry', e.target.value)} className={commonSelectClass}>
                                <option value="finance">Finance</option>
                                <option value="healthcare">Healthcare</option>
                                <option value="retail">Retail</option>
                                <option value="technology">Technology</option>
                                <option value="manufacturing">Manufacturing</option>
                            </select>
                        </div>
                         <div>
                            <label className="block text-brand-muted mb-1">Geography</label>
                            <select value={formData.benchmarking.geography} onChange={(e) => handleInputChange('benchmarking', 'geography', e.target.value)} className={commonSelectClass}>
                                <option value="North America">North America</option>
                                <option value="Europe">Europe</option>
                                <option value="Latin America">Latin America</option>
                                <option value="Asia Pacific">Asia Pacific</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div>
                                <label className="block text-brand-muted mb-1">Company Size (Employees)</label>
                                <input type="number" value={formData.benchmarking.companySize} onChange={(e) => handleInputChange('benchmarking', 'companySize', parseInt(e.target.value))} className={commonInputClass} />
                            </div>
                            <div>
                                <label className="block text-brand-muted mb-1">Number of Records Lost</label>
                                <input type="number" value={formData.benchmarking.recordsLost} onChange={(e) => handleInputChange('benchmarking', 'recordsLost', parseInt(e.target.value))} className={commonInputClass} />
                            </div>
                        </div>
                         <div>
                            <label className="block text-brand-muted mb-1">Type of Breach</label>
                            <select value={formData.benchmarking.breachType} onChange={(e) => handleInputChange('benchmarking', 'breachType', e.target.value)} className={commonSelectClass}>
                                <option value="phishing">Phishing</option>
                                <option value="ransomware">Ransomware</option>
                                <option value="insider threat">Insider Threat</option>
                                <option value="cloud misconfiguration">Cloud Misconfiguration</option>
                            </select>
                        </div>
                    </div>
                );
            case 'internal':
                const field = (tab: Tab, key: keyof typeof formData.internal, label: string, type = 'number', props = {}) => (
                    <div>
                        <label className="block text-brand-muted mb-1 text-sm">{label}</label>
                        {/* FIX: Cast 'key' to string to satisfy the 'field' parameter of handleInputChange which expects a string. */}
                        <input type={type} value={formData.internal[key]} onChange={(e) => handleInputChange(tab, key as string, type === 'number' ? parseFloat(e.target.value) : e.target.value)} className={commonInputClass} {...props} />
                    </div>
                );
                return (
                    <div className="space-y-4 text-sm">
                        <p className="text-brand-muted">This detailed method calculates a more accurate cost by breaking down expenses into four distinct categories.</p>
                        <details open className="bg-brand-bg p-3 rounded-md border border-brand-border">
                            <summary className="font-semibold text-brand-secondary cursor-pointer">1. Detection & Escalation</summary>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                {field('internal', 'detectionHours', 'Internal Team Hours')}
                                {field('internal', 'staffCost', 'Avg. Hourly Staff Cost ($)', 'number', {step: 5})}
                                {field('internal', 'toolsCost', 'Tools & Services Cost ($)')}
                                {field('internal', 'forensicsCost', 'External Forensics Cost ($)')}
                            </div>
                        </details>
                         <details className="bg-brand-bg p-3 rounded-md border border-brand-border">
                            <summary className="font-semibold text-brand-secondary cursor-pointer">2. Response & Remediation</summary>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                {field('internal', 'remediationHours', 'Remediation Hours')}
                                {field('internal', 'acquisitionsCost', 'New Acquisitions Cost ($)')}
                                {field('internal', 'crisisMgmtCost', 'Crisis Management Cost ($)')}
                            </div>
                        </details>
                        <details className="bg-brand-bg p-3 rounded-md border border-brand-border">
                            <summary className="font-semibold text-brand-secondary cursor-pointer">3. Revenue & Business Loss</summary>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                {field('internal', 'revenuePerHour', 'Avg. Revenue per Hour ($)')}
                                {field('internal', 'downtimeHours', 'Downtime Hours')}
                                {field('internal', 'affectedEmployees', '# Affected Employees')}
                                {field('internal', 'employeeCost', 'Avg. Employee Hourly Cost ($)')}
                                {field('internal', 'customerChurn', 'Estimated Customer Churn (%)')}
                             </div>
                        </details>
                        <details className="bg-brand-bg p-3 rounded-md border border-brand-border">
                            <summary className="font-semibold text-brand-secondary cursor-pointer">4. Post-Breach Costs</summary>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                {field('internal', 'fines', 'Legal & Regulatory Fines ($)')}
                                {field('internal', 'notificationCost', 'Notification & Victim Services ($)')}
                                {field('internal', 'insuranceIncrease', 'Insurance Premium Increase ($)')}
                            </div>
                        </details>
                    </div>
                );
            case 'proactive':
                 return (
                    <div className="space-y-4 text-sm">
                        <p className="text-brand-muted">This method projects an average cost for a likely attack scenario when you don't have historical data.</p>
                         <div>
                            <label className="block text-brand-muted mb-1">Critical Application</label>
                            <select value={formData.proactive.application} onChange={(e) => handleInputChange('proactive', 'application', e.target.value)} className={commonSelectClass}>
                                <option value="eCommerce">eCommerce</option>
                                <option value="Call Center">Call Center</option>
                                <option value="Mobile App">Mobile App</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-brand-muted mb-1">Attack Scenario</label>
                            <select value={formData.proactive.scenario} onChange={(e) => handleInputChange('proactive', 'scenario', e.target.value)} className={commonSelectClass}>
                                <option value="Ransomware">Ransomware</option>
                                <option value="Cloud Account Compromise">Cloud Account Compromise</option>
                                <option value="Phishing with Data Exfiltration">Phishing with Data Exfiltration</option>
                                <option value="Public-Facing Application Exploit">Public-Facing Application Exploit</option>
                            </select>
                        </div>
                         <div>
                            <label className="block text-brand-muted mb-1">Recovery Time Objective (RTO)</label>
                            <select value={formData.proactive.rto} onChange={(e) => handleInputChange('proactive', 'rto', parseInt(e.target.value))} className={commonSelectClass}>
                                <option value={7}>7 hours</option>
                                <option value={24}>24 hours</option>
                                <option value={72}>72 hours</option>
                            </select>
                        </div>
                         <div>
                            <label className="block text-brand-muted mb-1">Additional Context</label>
                            <textarea
                                value={formData.proactive.context}
                                onChange={(e) => handleInputChange('proactive', 'context', e.target.value)}
                                className={`${commonInputClass} h-24`}
                                placeholder="e.g., Mention specific vulnerabilities, detection capabilities, MTTR, presence of MDR, etc."
                            />
                        </div>
                    </div>
                );
        }
    };
    
    return (
        <div className="fixed inset-0 bg-brand-bg bg-opacity-80 flex items-center justify-center z-50 p-4">
            <div className="bg-brand-surface border border-brand-border rounded-lg shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col">
                <header className="flex items-center justify-between p-4 border-b border-brand-border">
                    <h2 className="text-xl font-bold text-brand-primary flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
                           <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 001.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                           <path d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V8a1 1 0 10-2 0v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1h2a1 1 0 100-2H5z" />
                        </svg>
                        AI Agent: Economic Valuation of Potential Financial Loss
                    </h2>
                    <button onClick={onClose} className="text-brand-muted hover:text-brand-secondary">
                        <CloseIcon />
                    </button>
                </header>

                <div className="flex flex-1 overflow-hidden">
                    <form onSubmit={handleSubmit} className="w-1/2 p-6 overflow-y-auto space-y-6">
                        <div className="border-b border-brand-border">
                            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                                {(['benchmarking', 'internal', 'proactive'] as Tab[]).map(tab => (
                                    <button
                                        key={tab}
                                        type="button"
                                        onClick={() => setActiveTab(tab)}
                                        className={`${activeTab === tab ? 'border-brand-primary text-brand-primary' : 'border-transparent text-brand-muted hover:text-brand-secondary'} whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm capitalize`}
                                    >
                                        {tab.replace('-', ' ')} Method
                                    </button>
                                ))}
                            </nav>
                        </div>
                        {renderContent()}
                        <div className="pt-4">
                             <button type="submit" disabled={loading} className="w-full bg-brand-primary text-brand-bg font-bold py-3 px-4 rounded-lg hover:bg-blue-400 transition-colors disabled:bg-brand-muted disabled:cursor-not-allowed">
                                {loading ? 'Calculating...' : 'Calculate with AI'}
                            </button>
                        </div>
                    </form>

                    <div className="w-1/2 p-6 border-l border-brand-border overflow-y-auto bg-brand-bg">
                        <h3 className="text-lg font-semibold text-brand-secondary mb-4">AI-Generated Analysis</h3>
                        {loading && <div className="text-center text-brand-muted">Generating analysis, please wait...</div>}
                        {error && <div className="p-4 bg-red-900/30 text-red-300 border border-red-500 rounded-md">{error}</div>}
                        {result && (
                            <div className="prose prose-invert prose-sm max-w-none text-brand-secondary whitespace-pre-wrap"
                                dangerouslySetInnerHTML={{ __html: result.replace(/\*\*(.*?)\*\*/g, '<strong class="text-brand-primary">$1</strong>').replace(/`([^`]+)`/g, '<code class="bg-brand-surface p-1 rounded-sm">$1</code>') }}
                            />
                        )}
                        {!loading && !result && !error && (
                            <div className="text-center text-brand-muted p-8 border-2 border-dashed border-brand-border rounded-lg">
                                <p>The analysis of your request will appear here.</p>
                                <p className="mt-2 text-xs">Fill in the details on the left and click "Calculate with AI".</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAgent;
