import React, { useState, FormEvent, useEffect, useRef } from 'react';
import { renderMarkdown } from '../markdown';
import { GoogleGenAI, Chat } from "@google/genai";
import { ChatMessage } from '../types';
import PromptLibrary from './PromptLibrary';

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
    </svg>
);

interface ChatbotProps {
    onClose: () => void;
    setActivePage: (pageId: string) => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ onClose, setActivePage }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [chat, setChat] = useState<Chat | null>(null);
    const [isLibraryOpen, setIsLibraryOpen] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            // @google/genai: Use gemini-3-pro-preview for complex text tasks.
            const newChat = ai.chats.create({
                model: 'gemini-3-pro-preview',
                config: {
                    systemInstruction: `You are an expert AI cybersecurity analyst and an assistant for the CyberSecurity Service Portal platform. Your primary purpose is to help users understand and analyze the data presented within the application.

When a user asks a question:
1.  **Be Specific and Guide the User:** Your answers MUST guide the user to the exact location of the data within the application. Reference the specific page, tab, and the name of the chart or table.
2.  **Provide Clickable Links:** When you reference a page, you MUST embed a clickable link that takes the user directly to that page. Use the markdown format \`[Link Text](app://page-id)\`. For example, to link to the Vulnerability Management page, use \`[Vulnerability Management page](app://vulnerability-management)\`.
3.  **Synthesize and Analyze:** Do not just state data. Synthesize information from different parts of the application if necessary. For example, if a user asks about the risk of a TTP, you could mention its coverage in 'Monitoring & Response' and which critical assets are affected by it from 'ISMS Maturity'.
4.  **Use Actual Data Context:** Your answers should be based on the context of the data provided in the user's prompt. When asked for analysis, perform that analysis.
5.  **Formatting:** Use clear markdown for readability. Use bolding to highlight key terms, pages, and UI elements. Use lists to break down complex information.
6.  **Tone:** Be professional, concise, and helpful. Act as a knowledgeable partner to the user.

**Available Page IDs for Linking:**
- Company Profile: \`company-profile\`
- Strategic CISO Dashboard: \`dashboard-strategic-ciso\`
- Technical CISO Dashboard: \`dashboard-technical-ciso\`
- Compliance Lead Dashboard: \`dashboard-compliance-lead\`
- Business & Security Plan Alignment: \`business-security-plan-alignment\`
- Executive/Board Cybersecurity Literacy: \`executive-board-cybersecurity-literacy\`
- Regulatory & Compliance Attestation: \`regulatory-compliance-attestation\`
- Business Risk Exposure Reduction: \`business-risk-exposure-reduction\`
- Security Investment ROI: \`security-investment-roi\`
- Mean Time to Recover (MTTR): \`mean-time-to-recover\`
- Critical Asset Control Coverage: \`critical-asset-control-coverage\`
- Strategic Regulatory Non-Conformities: \`strategic-regulatory-non-conformities\`
- Regulatory Compliance Gap: \`regulatory-compliance-gap\`
- Audits Without Critical Findings: \`audits-without-critical-findings\`
- Vulnerability Management: \`vulnerability-management\`
- Attack Surface Management: \`attack-surface-management\`
- Defense Surface: \`defense-surface\`
- Monitoring & Response: \`monitoring-response\`
- Threat Intelligence: \`threat-intelligence\`
- Financial Impact: \`financial-impact\`
- ISMS Maturity: \`isms-maturity\`
- DORA Dashboard: \`dora\`
- DORA - ICT Risk Management: \`dora-ict-risk-management\`
- DORA - Incident Reporting: \`dora-incident-reporting\`
- DORA - Digital Operational Resilience Testing: \`dora-digital-operational-resilience-testing\`
- DORA - Third-Party Risk Management: \`dora-third-party-risk-management\`
- DORA - Threat Intelligence & Information Sharing: \`dora-threat-intelligence-and-information-sharing\`
- Benchmarking: \`benchmarking\`
`
                }
            });
            setChat(newChat);
             setMessages([{
                role: 'system',
                content: 'Hello! I am your AI assistant. How can I help you analyze your cybersecurity data today? You can ask me a question directly or explore our **Prompt Library** for ideas.'
            }]);
        } catch (e) {
            console.error(e);
            setError("Failed to initialize the AI Chatbot. Please check your API key and configuration.");
        }
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

        if (chatContainerRef.current) {
            const appLinks = chatContainerRef.current.querySelectorAll('a[href^="app://"]');
            appLinks.forEach(link => {
                const anchor = link as HTMLAnchorElement;
                if (anchor.dataset.listenerAttached) return;

                anchor.dataset.listenerAttached = 'true';
                const pageId = anchor.href.substring(6); // remove 'app://'
                
                anchor.addEventListener('click', (e) => {
                    e.preventDefault();
                    setActivePage(pageId);
                });
                
                anchor.style.color = '#58A6FF';
                anchor.style.textDecoration = 'underline';
                anchor.style.cursor = 'pointer';
            });
        }

    }, [messages, isLoading, setActivePage]);

    const handleSubmit = async (e?: FormEvent) => {
        e?.preventDefault();
        if (!inputValue.trim() || isLoading || !chat) return;

        const newUserMessage: ChatMessage = { role: 'user', content: inputValue };
        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');
        setIsLoading(true);
        setError(null);
        
        const newAIMessage: ChatMessage = { role: 'model', content: '' };
        setMessages(prev => [...prev, newAIMessage]);

        try {
            const result = await chat.sendMessageStream({ message: inputValue });
            let text = '';
            for await (const chunk of result) {
                // @google/genai: Use the .text property to get the response text, not text().
                text += chunk.text;
                setMessages(prev => {
                    const updatedMessages = [...prev];
                    updatedMessages[updatedMessages.length - 1].content = text;
                    return updatedMessages;
                });
            }
        } catch (err) {
            console.error(err);
            const errorMessage = "Sorry, I encountered an error. Please try again.";
            setMessages(prev => {
                const updatedMessages = [...prev];
                updatedMessages[updatedMessages.length - 1].content = errorMessage;
                return updatedMessages;
            });
            setError("An error occurred while communicating with the AI.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSelectPrompt = (prompt: string) => {
        setInputValue(prompt);
        setIsLibraryOpen(false);
    };

    return (
        <div className="fixed inset-0 bg-brand-bg bg-opacity-80 flex items-center justify-center z-50 p-4">
            <div className="bg-brand-surface border border-brand-border rounded-lg shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col">
                <header className="flex items-center justify-between p-4 border-b border-brand-border">
                    <h2 className="text-xl font-bold text-brand-primary">AI Chatbot</h2>
                    <button onClick={onClose} className="text-brand-muted hover:text-brand-secondary">
                        <CloseIcon />
                    </button>
                </header>

                <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.role === 'system' ? (
                                 <div className="w-full text-center text-sm text-brand-muted p-4 border border-dashed border-brand-border rounded-lg">
                                    {msg.content.split('**Prompt Library**').map((part, i) =>
                                        i === 0 ? <span key={i}>{part}</span> : (
                                            <React.Fragment key={i}>
                                                <button onClick={() => setIsLibraryOpen(true)} className="font-bold text-brand-primary hover:underline">Prompt Library</button>
                                                {part}
                                            </React.Fragment>
                                        )
                                    )}
                                </div>
                            ) : (
                                <div className={`max-w-xl p-3 rounded-lg ${msg.role === 'user' ? 'bg-brand-primary text-brand-bg' : 'bg-brand-bg'}`}>
                                    <div 
                                        className="prose prose-invert prose-sm max-w-none" 
                                        dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} 
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                    {isLoading && messages[messages.length - 1]?.role === 'model' && (
                        <div className="flex justify-start">
                             <div className="max-w-xl p-3 rounded-lg bg-brand-bg">
                                <span className="animate-pulse">...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                 {error && <div className="p-3 mx-4 mb-2 bg-red-900/30 text-red-300 border border-red-500 rounded-md text-sm">{error}</div>}
                 
                 {isLibraryOpen && <PromptLibrary onSelectPrompt={handleSelectPrompt} onClose={() => setIsLibraryOpen(false)} />}

                <div className="p-4 border-t border-brand-border">
                    <form onSubmit={handleSubmit} className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask the AI about your security data..."
                            className="flex-1 p-2 bg-brand-bg border border-brand-border rounded-md focus:ring-2 focus:ring-brand-primary focus:outline-none"
                            disabled={isLoading}
                        />
                        <button type="submit" disabled={isLoading} className="bg-brand-primary text-brand-bg p-2 rounded-md hover:bg-blue-400 disabled:bg-brand-muted">
                            <SendIcon />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Chatbot;
