import React from 'react';
import { promptLibrary } from '../data/promptLibraryData';

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

interface PromptLibraryProps {
    onSelectPrompt: (prompt: string) => void;
    onClose: () => void;
}

const PromptLibrary: React.FC<PromptLibraryProps> = ({ onSelectPrompt, onClose }) => {
    return (
        <div className="absolute inset-0 bg-brand-surface bg-opacity-95 p-6 flex flex-col animate-fade-in">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-brand-primary">Prompt Library</h3>
                <button onClick={onClose} className="text-brand-muted hover:text-brand-secondary"><CloseIcon/></button>
            </div>
            <div className="flex-1 overflow-y-auto pr-2">
                <div className="space-y-4">
                    {promptLibrary.map(category => (
                        <div key={category.category}>
                            <h4 className="font-semibold text-brand-secondary mb-2 border-b border-brand-border pb-1">{category.category}</h4>
                            <div className="space-y-2">
                                {category.prompts.map((prompt, index) => (
                                    <button
                                        key={index}
                                        onClick={() => onSelectPrompt(prompt)}
                                        className="w-full text-left p-2 text-sm text-brand-muted hover:bg-brand-bg hover:text-brand-primary rounded-md transition-colors"
                                    >
                                        - {prompt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PromptLibrary;
