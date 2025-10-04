
import React, { useState } from 'react';

interface InputFormProps {
    onGenerate: (prompt: string) => void;
    isLoading: boolean;
}

const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.84 2.84l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.84 2.84l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.84-2.84l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813a3.75 3.75 0 0 0 2.84-2.84l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036a3 3 0 0 0 2.154 2.154l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258a3 3 0 0 0-2.154 2.154l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a3 3 0 0 0-2.154-2.154l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a3 3 0 0 0 2.154-2.154l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.558l.52 1.82a2.25 2.25 0 0 0 1.616 1.616l1.82.52a.75.75 0 0 1 0 1.424l-1.82.52a2.25 2.25 0 0 0-1.616 1.616l-.52 1.82a.75.75 0 0 1-1.424 0l-.52-1.82a2.25 2.25 0 0 0-1.616-1.616l-1.82-.52a.75.75 0 0 1 0-1.424l1.82-.52a2.25 2.25 0 0 0 1.616-1.616l.52-1.82a.75.75 0 0 1 .712-.558Z" clipRule="evenodd" />
    </svg>
);

export const InputForm: React.FC<InputFormProps> = ({ onGenerate, isLoading }) => {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (prompt.trim()) {
            onGenerate(prompt);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl flex flex-col sm:flex-row items-center gap-4">
            <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., a cozy night in, an outdoor adventure, something cheap..."
                className="w-full px-5 py-4 text-base text-charcoal bg-white border border-soft-pink rounded-full shadow-sm focus:ring-2 focus:ring-rose-gold focus:outline-none transition-shadow duration-300 placeholder-charcoal/40"
                disabled={isLoading}
            />
            <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-rose-gold text-white font-semibold rounded-full shadow-lg hover:bg-rose-gold/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-gold transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
            >
                {isLoading ? 'Crafting...' : 'Generate Ideas'}
                {!isLoading && <SparkleIcon className="w-5 h-5"/>}
            </button>
        </form>
    );
};
