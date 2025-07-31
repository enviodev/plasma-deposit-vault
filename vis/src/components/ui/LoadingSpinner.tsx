import React from 'react';

const LoadingSpinner: React.FC = () => {
    return (
        <div className="min-h-screen bg-terminal-bg flex items-center justify-center">
            <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-terminal-accent mb-4"></div>
                <div className="text-terminal-accent text-lg font-mono">
                    Loading Plasma Vault Data...
                </div>
                <div className="text-terminal-text-dim text-sm mt-2">
                    Connecting to GraphQL endpoint
                </div>
            </div>
        </div>
    );
};

export default LoadingSpinner; 