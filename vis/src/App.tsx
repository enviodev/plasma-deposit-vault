import React from 'react';
import { ApolloProvider } from '@apollo/client';
import { client } from './graphql/client';
import Dashboard from './components/Dashboard';

function App() {
    return (
        <ApolloProvider client={client}>
            <div className="min-h-screen bg-terminal-bg text-terminal-text font-mono">
                <Dashboard />
            </div>
        </ApolloProvider>
    );
}

export default App; 