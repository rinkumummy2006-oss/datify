
import React from 'react';

export const LoadingSpinner: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 border-4 border-t-4 border-rose-gold border-t-transparent rounded-full animate-spin"></div>
            <p className="text-rose-gold font-semibold text-lg">Finding the perfect date...</p>
        </div>
    );
};
