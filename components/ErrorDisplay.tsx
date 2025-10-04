
import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

const ExclamationIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
    </svg>
);


export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="w-full max-w-2xl bg-red-100 border-l-4 border-red-500 text-red-700 p-6 rounded-r-lg shadow-md" role="alert">
        <div className="flex items-center">
            <ExclamationIcon className="h-8 w-8 text-red-500 mr-4" />
            <div>
                <p className="font-bold text-lg">Oops! Something went wrong.</p>
                <p className="text-sm">{message}</p>
            </div>
        </div>
    </div>
  );
};
