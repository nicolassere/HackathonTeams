import React from 'react';
import Teams from './components/Teams/Teams';
import Header from './components/Header';

function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <Header />
            <main className="pt-16">
                <Teams />
            </main>
        </div>
    );
}

export default App;