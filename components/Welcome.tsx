
import React from 'react';

const hearts = [
  { top: '10%', left: '15%', size: 'w-8 h-8', delay: '0s' },
  { top: '20%', left: '80%', size: 'w-12 h-12', delay: '0.5s' },
  { top: '70%', left: '10%', size: 'w-10 h-10', delay: '1s' },
  { top: '80%', left: '90%', size: 'w-6 h-6', delay: '1.5s' },
  { top: '50%', left: '50%', size: 'w-16 h-16', delay: '0.2s' },
  { top: '35%', left: '30%', size: 'w-6 h-6', delay: '1.2s' },
  { top: '60%', left: '70%', size: 'w-8 h-8', delay: '0.8s' },
];

const FloatingHeart: React.FC<{ top: string, left: string, size: string, delay: string }> = ({ top, left, size, delay }) => (
  <div
    className={`absolute text-rose-gold/20 animate-pulse ${size}`}
    style={{ top, left, animationDelay: delay, animationDuration: '4s' }}
  >
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
      <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-1.383-.597 15.185 15.185 0 0 1-2.4-1.37c-.863-.603-1.7-1.26-2.453-1.948-1.773-1.58-2.78-3.218-2.78-5.32 0-2.39 1.95-4.333 4.343-4.333 1.254 0 2.378.504 3.222 1.396l.065.059.065-.059a4.842 4.842 0 0 1 3.222-1.396c2.393 0 4.343 1.943 4.343 4.333 0 2.102-1.007 3.74-2.78 5.32-.753.688-1.59 1.345-2.453 1.948-1.773 1.58-2.78 3.218-2.78 5.32a6.742 6.742 0 0 1-.035.45c-.013.146-.027.292-.04.433Z" />
    </svg>
  </div>
);

export const Welcome: React.FC = () => {
    return (
        <div className="relative w-full max-w-4xl text-center bg-white/50 p-10 rounded-2xl shadow-lg border border-soft-pink overflow-hidden">
            {hearts.map((heart, i) => <FloatingHeart key={i} {...heart} />)}
            <div className="relative z-10">
                <h3 className="text-3xl font-serif font-bold text-charcoal mb-4">Your Next Adventure Awaits</h3>
                <p className="text-charcoal/80 text-lg max-w-2xl mx-auto">
                    Whether you're planning a special occasion or just a simple weeknight together, let us spark your imagination. Enter a mood, a preference, or a keyword above to begin.
                </p>
            </div>
        </div>
    );
};
