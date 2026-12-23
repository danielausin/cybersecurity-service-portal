interface PromptCategory {
    category: string;
    prompts: string[];
}

export const promptLibrary: PromptCategory[] = [
    {
        category: 'Company Profile',
        prompts: [
            "Analyze the 'AI-Driven Project Portfolio Optimization' table on the 'Budget Impact' tab. Which project offers the most significant cost savings, and what is the justification?",
            "Based on the strategic projects in the 'Action Plan', which project seems most critical for reducing risk to our Mobile Application and what's its cost?",
            "Which GRC-related strategic projects on the 'Action Plan' tab are key to improving our overall compliance maturity, and what is their total budget?",
            "From the 'Budget' table on the 'Data Analysis' tab, which three services have the highest annual cost? Can we find optimization opportunities for them in the 'Budget Impact' section?",
            "Identify the strategic project with the highest cost on the 'Action Plan' tab. What is its primary objective and how does it reduce risk for our main business services?"
        ]
    },
    {
        category: 'Dashboards',
        prompts: [
            "For the Strategic CISO, which KPI is trending most negatively? Guide me to the detailed page so I can formulate a remediation plan.",
            "Based on the 'Security Investment ROI' KPI for the Strategic CISO, which related projects are contributing most to our positive ROI? I want to see if we can double down on similar initiatives.",
            "On the Technical CISO Dashboard, the 'Critical Vulnerabilities Patched (SLA)' KPI is at 96%. Which page can I visit to see the specific vulnerabilities that are *not* being patched within the SLA?",
            "The 'Compliance Audit Success Rate' for the Compliance Lead is 100%. Which projects listed on the dashboard are contributing to this success, and where can I find more details on them?",
            "The SOC Performance MTTR on the Technical CISO dashboard is 45 mins. Which projects are aimed at reducing this, and where can I find the budget for those projects to assess cost-effectiveness?"
        ]
    },
    {
        category: 'Exposure Management (Vulnerability, Attack & Defense Surface)',
        prompts: [
            "Analyze the 'Prioritized Asset Hardening Plan' in 'Vulnerability Management'. Which remediation has the highest cost-per-CVSS-point (Cost / CVSS score)? Identify any that seem disproportionately expensive to optimize our remediation budget.",
            "Find the asset in the 'Prioritized Asset Hardening Plan' that is both 'Critical in ISMS' and 'Under Threat Profile', and is associated with the 'CloudBreach' campaign. What is the plan to remediate this top-priority risk?",
            "From 'Attack Surface Management' > 'EASM', identify all assets belonging to the 'InnoSolutions' subsidiary. Generate a plan to either integrate or decommission these assets to reduce the attack surface inherited from the acquisition.",
            "In 'Defense Surface', find the 'Use Case' for 'Suspicious PowerShell Command Line' which is currently inactive. What would be the cost and effort to activate this use case to improve our remediation capabilities against fileless malware?",
            "Which 'Not Activated Policy' in the 'Vulnerability Scanner Dataset' on the 'Defense Surface' page presents the biggest compliance risk for DORA's resilience testing requirements? Prioritizing this will improve our compliance maturity."
        ]
    },
    {
        category: 'SOC Operations (Monitoring & Response, Threat Intelligence)',
        prompts: [
            "Analyze the 'AI-Driven SOC Budget Optimization' table in 'Monitoring & Response'. Calculate the total annualized savings and compare it to the cost of the 'Google SecOps Integration' project (OP02). What is the ROI for this automation investment?",
            "Run the 'AI-Driven Negative Impact Scenarios' in 'Threat Intelligence'. Compare the top scenario's potential loss to the cost of the 'Microsegmentation' project (OP03). Can we justify prioritizing OP03 as a key risk reduction measure?",
            "The 'Monitoring & Response' > 'Effectiveness' tab shows a high MTTR for the Call Center. Cross-reference this with the 'Uncovered TTPs' list and identify a TTP relevant to call center threats. What is the cost to develop a playbook for it?",
            "The 'Threat Intelligence' > 'Action Plan' tab lists 'Targeted Systems' vulnerable to new campaigns. Which of these systems are also ISMS Critical Assets? We need to prioritize hardening them to shrink our most critical attack surface.",
            "Find a TTP in the 'Threat Exposure' table ('Threat Intelligence') that has low 'Detection Maturity' but is mapped to an ISO 27001 control. What non-activated rules would improve both our detection posture and our compliance evidence?"
        ]
    },
    {
        category: 'Resilience (Benchmarking, Financial Impact)',
        prompts: [
            "On the 'Benchmarking' > 'Threat Scoring' tab, our budget is X while peers with a similar threat score have a budget of Y. What projects in our 'Action Plan' could we defer or re-scope to better align our spending with the industry benchmark without increasing risk?",
            "Using the 'Interactive Mitigation Analysis' for the Mobile App on the 'Financial Impact' page, disable all services. What is the total 'Unmitigated Loss' for a 24-hour outage, and how does this compare to our annual security budget to demonstrate the value of our entire program?",
            "Our 'MTTR Average' is higher than 75% of our peers on the 'Benchmarking' page. Go to the 'Monitoring & Response' > 'Effectiveness' tab and identify the top 'Improvement Case' that promises the largest reduction in MTTR. What is its cost?",
            "According to the 'Benchmarking' > 'Number of Critical Vulnerabilities' tab, we have more critical vulnerabilities than the median for our sector. Which 'Rule Deployment Project' in 'ISMS Maturity' > 'Budget Impact' would have the biggest impact on reducing this number and shrinking our attack surface?",
            "The 'Financial Impact' > 'Call Center' page estimates high 'Post-Breach Costs' including fines. Correlate this with DORA requirements for incident reporting. How can we justify investing in SOAR playbooks to reduce MTTR and minimize the risk of these compliance-related financial penalties?"
        ]
    },
    {
        category: 'Governance (ISMS Maturity, DORA)',
        prompts: [
            "On the 'ISMS Maturity' > 'Budget Impact' tab, what is the total cost for 'Risk Treatment Plan' projects? Compare this to the potential risk reduction shown in the 'Risk Budget Trend' chart to identify projects with the best cost-to-risk-reduction ratio.",
            "Find the ISMS Critical Asset with the highest 'Residual Risk' on the 'ISMS Maturity' > 'Data Analysis' table that has a 'Risk Analysis Status' of 'Pending'. Prioritizing the completion of its risk analysis is critical to understanding and mitigating our top risks.",
            "In 'ISMS Maturity' > 'Action Plan', which 'Documentation Status' item is still in 'Drafted' state and is linked to our 'Incident Management Policy'? Finalizing this is crucial for improving our remediation and recovery processes and meeting DORA requirements.",
            "The 'Third-Party Risk Management' table in 'ISMS Maturity' > 'Action Plan' shows the 'Payment Gateway Provider' analysis is 'In Progress' with a low maturity score. How does this increase our attack surface, and what's the plan to mitigate this supply chain risk?",
            "The 'DORA' > 'ICT Risk Management' page shows several vulnerabilities are 'Overdue'. List these and explain how they impact our DORA compliance maturity. What is the immediate action plan to remediate them?"
        ]
    },
    {
        category: 'Strategic Insights & Decision Support',
        prompts: [
            "Calculate the ROI for Project OP02 ('Google SecOps Integration') by comparing its cost to the projected annual savings from the 'AI-Driven SOC Budget Optimization' analysis. Should we approve this project?",
            "Based on the 'SOC Operations' budget, which log source has the highest cost-to-alert ratio (cost per critical/high alert)? Suggest a strategy to optimize its ingestion without losing critical visibility.",
            "Analyze the 'Prioritized Asset Hardening Plan'. Identify the top 3 remediation actions with the lowest cost but highest impact on reducing CVSS-based risk. Justify why these should be our immediate focus for a quick win.",
            "Synthesize data from Threat Intelligence, Vulnerability Management, and ISMS. What is the single most critical risk facing our Mobile Application right now, and what is your top recommended mitigation project?",
            "Simulate the financial impact of the 'CloudBreach' campaign targeting our cloud assets. Based on the 'Negative Impact Scenarios', is it more cost-effective to invest in Project OP04 (PAM) or Project OP03 (Microsegmentation) to counter this threat?",
            "Considering our threat profile, which unpatched vulnerability on a public-facing asset presents the most immediate danger of exploitation? Provide a concise risk statement.",
            "Our MTTR for the Call Center is consistently high. Analyze the related security alerts and TTPs. Propose a specific SOAR playbook that would most effectively reduce this MTTR and estimate its implementation cost.",
            "Which inactive EDR rule or SIEM use case, if enabled, would provide the best improvement in detection coverage against the 'FIN7' threat actor? Justify your choice.",
            "We have 8 vulnerabilities with a 'Pending' status on the DORA ICT Risk Management page. Create a prioritized remediation plan for these, estimating the total hours and cost required to become compliant.",
            "Identify all assets discovered via 'Shadow IT Discovery' in the ASM and EASM tabs. Categorize them by risk and propose a 30-day action plan to either decommission or securely onboard them.",
            "Review the 'Third-Party Risk Management' analysis. Which provider poses the highest risk to our DORA compliance due to their low maturity score? What immediate actions should our vendor management team take?",
            "Analyze our defense surface. Which single security policy, if enforced across all relevant assets, would result in the largest reduction of our attack surface against known threat campaigns?",
            "What are the top 3 overdue vulnerabilities that are negatively impacting our DORA compliance maturity? What is the business impact if we don't remediate them in the next 7 days?",
            "Analyze our ISO 27001 control gaps mapped to TTPs. Recommend the single most cost-effective project that would close the most significant compliance gap and improve our detection maturity simultaneously.",
            "Generate a concise executive summary for the board. Explain how our current $595,400 strategic project portfolio directly reduces our top 3 business risks and supports our goal of ISO 27001 certification.",
            "Evaluate Project GR01 ('ISO 27001 Certification'). Given its 'At Risk' status and budget overrun, conduct a cost-benefit analysis. Is the projected improvement in compliance maturity and risk reduction worth the additional investment?",
            "Our 'MTTR Average' is trending downwards but still above our peers in the 'Benchmarking' data. Analyze the 'Improvement Cases' in Monitoring & Response and recommend which one we should fund to become a top-quartile performer."
        ]
    }
];