import React from 'react';

interface ErrorMessageProps {
    error: any;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ error }) => {
    return (
        <div className="min-h-screen bg-terminal-bg flex items-center justify-center">
            <div className="text-center max-w-md">
                <div className="text-terminal-error text-4xl mb-4">⚠️</div>
                <div className="text-terminal-error text-lg font-mono mb-2">
                    Connection Error
                </div>
                <div className="text-terminal-text-dim text-sm mb-4">
                    Failed to load dashboard data
                </div>
                <div className="bg-terminal-surface border border-terminal-error rounded p-4 text-left">
                    <div className="text-terminal-error text-sm font-mono">
                        {error?.message || 'Unknown error occurred'}
                    </div>
                    <div className="text-terminal-text-dim text-xs mt-2">
                        Please ensure the GraphQL server is running at http://localhost:8080/v1/graphql
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ErrorMessage; 