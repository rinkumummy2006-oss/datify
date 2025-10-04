
import React from 'react';

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-1.383-.597 15.185 15.185 0 0 1-2.4-1.37c-.863-.603-1.7-1.26-2.453-1.948-1.773-1.58-2.78-3.218-2.78-5.32 0-2.39 1.95-4.333 4.343-4.333 1.254 0 2.378.504 3.222 1.396l.065.059.065-.059a4.842 4.842 0 0 1 3.222-1.396c2.393 0 4.343 1.943 4.343 4.333 0 2.102-1.007 3.74-2.78 5.32-.753.688-1.59 1.345-2.453 1.948-1.773 1.58-2.78 3.218-2.78 5.32a6.742 6.742 0 0 1-.035.45c-.013.146-.027.292-.04.433Z" />
    </svg>
);


export const Header: React.FC = () => {
    return (
        <header className="bg-cream shadow-md w-full">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-center h-20">
                    <div className="flex items-center space-x-3">
                        <HeartIcon className="w-8 h-8 text-rose-gold" />
                        <h1 className="text-3xl font-bold font-serif text-charcoal tracking-wider">
                            Date Night AI
                        </h1>
                    </div>
                </div>
            </div>
        </header>
    );
};
