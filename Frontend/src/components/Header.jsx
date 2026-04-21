import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Sun, Moon, Calendar, ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import accountImage from "../../public/images/accountImage.jfif"

const Header = ({ theme, toggleTheme, dateFilter, setDateFilter, isSidebarOpen, setIsSidebarOpen }) => {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);
    
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen]);
    
    const getRangeDisplay = () => {
        if (dateFilter.label !== 'Custom') return dateFilter.label;
        
        const start = new Date(dateFilter.startDate).toLocaleDateString('en-GB');
        const end = new Date(dateFilter.endDate).toLocaleDateString('en-GB');
        return `${start} - ${end}`;
    };

    const applyStandardRange = (label, days) => {
        const today = new Date();
        const start = new Date();
        start.setDate(today.getDate() - days);

        setDateFilter({
            label: label,
            startDate: start.toISOString().split('T')[0],
            endDate: today.toISOString().split('T')[0]
        });
        setIsMenuOpen(false);
    };

    const getPageTitle = () => {
        const path = location.pathname;
        if (path === '/') return 'Dashboard';
        if (path === '/lookup') return 'Reward Lookup';
        if (path === '/flagged') return 'Flagged Cases';
        if (path === '/commuters') return 'Commuter Registry';
        if (path.startsWith('/reward/')) return 'Transaction Detail';
        return 'MTSAI Console';
    };

    const headerBg = theme === 'dark' ? 'rgba(11, 11, 15, 0.8)' : 'rgba(247, 248, 250, 0.8)';

    return (
        <header 
            className="h-auto min-h-[80px] flex items-center px-4 sm:px-10 sticky top-0 z-50 transition-all duration-300 border-b backdrop-blur-md" 
            style={{ backgroundColor: headerBg, borderColor: 'var(--border-color)' }}
        >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="lg:hidden p-2 hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-xl transition-all"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        <MenuIcon size={24} />
                    </button>
                    <h1 className="text-2xl lg:text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>{getPageTitle()}</h1>
                </div>
                
                <div className="flex items-center gap-3 w-full lg:w-auto">
                    <div className="relative flex-1 lg:w-auto" ref={menuRef}>
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="flex items-center justify-between lg:justify-start gap-3 px-4 py-2.5 rounded-2xl border text-sm font-medium transition-all hover:bg-slate-50 dark:hover:bg-neutral-800 shadow-sm w-full lg:min-w-[180px]"
                            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                        >
                            <Calendar size={18} className="text-blue-500 shrink-0" />
                            <span className="flex-1 text-left truncate">{getRangeDisplay()}</span>
                            <ChevronDown size={14} className={`transition-transform shrink-0 ${isMenuOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isMenuOpen && (
                            <div 
                                className="absolute top-14 left-0 w-72 border rounded-3xl shadow-2xl p-2 z-[100] animate-in fade-in zoom-in-95 duration-200"
                                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                            >
                                <div className="space-y-1 pb-2 mb-2 border-b" style={{ borderColor: 'var(--border-color)' }}>
                                    <button onClick={() => applyStandardRange('Today', 0)} className={`w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-blue-600 hover:text-white rounded-xl transition-all ${theme === 'dark' ? 'text-white' : 'text-slate-700'}`}>Today</button>
                                    <button onClick={() => applyStandardRange('Last 7 Days', 7)} className={`w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-blue-600 hover:text-white rounded-xl transition-all ${theme === 'dark' ? 'text-white' : 'text-slate-700'}`}>Last 7 Days</button>
                                    <button onClick={() => applyStandardRange('Last 30 Days', 30)} className={`w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-blue-600 hover:text-white rounded-xl transition-all ${theme === 'dark' ? 'text-white' : 'text-slate-700'}`}>Last 30 Days</button>
                                </div>
 

                                <div className="px-4 py-3">
                                    <p className="text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Custom Range</p>
                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <label className="text-[9px] font-black text-slate-400 uppercase">Start Date</label>
                                            <input 
                                                type="date" 
                                                value={dateFilter.startDate}
                                                onChange={(e) => setDateFilter({...dateFilter, startDate: e.target.value, label: 'Custom'})}
                                                className="w-full border-none rounded-lg p-2 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                                                style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)' }}
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[9px] font-black text-slate-400 uppercase">End Date</label>
                                            <input 
                                                type="date" 
                                                value={dateFilter.endDate}
                                                onChange={(e) => setDateFilter({...dateFilter, endDate: e.target.value, label: 'Custom'})}
                                                className="w-full border-none rounded-lg p-2 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                                                style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)' }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-3 sm:gap-8">
                        <div 
                            onClick={toggleTheme}
                            className="flex items-center gap-2 p-1.5 rounded-full border cursor-pointer relative w-14 h-7 transition-all shrink-0"
                            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                        >
                            <div className={`absolute top-1 bottom-1 w-5 h-5 rounded-full bg-blue-600 transition-all duration-300 transform ${theme === 'dark' ? 'translate-x-[26px]' : 'translate-x-0'}`} />
                            <Sun size={12} className={`z-10 ml-0.5 ${theme === 'light' ? 'text-white' : 'text-slate-400'}`} />
                            <Moon size={12} className={`z-10 ml-auto mr-0.5 ${theme === 'dark' ? 'text-white' : 'text-slate-400'}`} />
                        </div>

                        <div className="flex items-center gap-3 cursor-pointer group shrink-0">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-500 transition-all">
                                <img src={accountImage} alt="User" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
