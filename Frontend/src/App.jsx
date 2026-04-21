import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardContent from './components/DashboardContent';
import RewardLookupPage from './components/RewardLookupPage';
import FlaggedCasesPage from './components/FlaggedCasesPage';
import CommutersPage from './components/CommutersPage';
import RewardDetailViewWrapper from './components/RewardDetailViewWrapper';

const App = () => {
    const [theme, setTheme] = useState('dark');

    const [dateFilter, setDateFilter] = useState({
        label: 'Last 30 Days',
        startDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0]
    });

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        document.body.style.backgroundColor = theme === 'dark' ? '#0B0B0F' : '#F7F8FA';
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <Router>
            <div className="flex min-h-screen font-sans selection:bg-emerald-50 selection:text-emerald-900 overflow-x-hidden">
                <Toaster position="top-right" />
                <Sidebar theme={theme} isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

                <main className="flex-1 flex flex-col h-screen overflow-hidden min-w-0 transition-all duration-300">
                    <Header 
                        theme={theme} 
                        toggleTheme={toggleTheme} 
                        dateFilter={dateFilter}
                        setDateFilter={setDateFilter}
                        isSidebarOpen={isSidebarOpen}
                        setIsSidebarOpen={setIsSidebarOpen}
                    />
                    
                    <div className="flex-1 px-4 sm:px-10 py-6 sm:py-10 overflow-y-auto no-scrollbar">
                        <Routes>
                            <Route path="/" element={<DashboardContent dateFilter={dateFilter} />} />
                            <Route path="/lookup" element={<RewardLookupPage dateFilter={dateFilter} />} />
                            <Route path="/flagged" element={<FlaggedCasesPage dateFilter={dateFilter} />} />
                            <Route path="/commuters" element={<CommutersPage dateFilter={dateFilter} />} />
                            <Route path="/reward/:rewardId" element={<RewardDetailViewWrapper theme={theme} />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </div>
                </main>
            </div>
        </Router>
    );
};

export default App;