import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Filter, Download, ArrowUpDown } from 'lucide-react';
import { searchRewards } from '../services/rewardService';

const RewardLookupPage = ({ dateFilter }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [rewards, setRewards] = useState([]);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [statusFilter, setStatusFilter] = useState('All');

    const handleExportRegistry = () => {
        if (rewards.length === 0) return;

        const csvHeader = 'SL NO,Ticket ID,Reward ID,Commuter,Amount,Status\n';
        
        const csvBody = visibleRewards.map((r, i) => (
            `${i + 1},${r.ticketId},${r.rewardId},"${r.commuterName}",${r.rewardAmount},${r.status}`
        )).join('\n');

        const blob = new Blob([csvHeader + csvBody], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', `MTSAi_Rewards_Report_${new Date().toLocaleDateString()}.csv`);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleSearch = useCallback(async (e) => {
        if(e) e.preventDefault();
        setLoading(true);
        try {
            const data = await searchRewards(query, dateFilter?.start, dateFilter?.end);
            setRewards(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [query, dateFilter]);

    useEffect(() => {
        handleSearch();
    }, [handleSearch]);

    const handleSearchManual = (e) => {
        if(e) e.preventDefault();
        handleSearch();
    };

    const visibleRewards = statusFilter === 'All' 
        ? rewards 
        : rewards.filter(r => r.status === statusFilter);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
            
            <div className="bento-card overflow-visible">
                <form onSubmit={handleSearchManual} className="flex items-center gap-2">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
                        <input 
                            type="text" 
                            placeholder="Search Ticket ID, Reward ID, or Commuter Name..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl py-2.5 pl-9 pr-4 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm text-slate-900 dark:text-white"
                        />
                    </div>
                    <button type="submit" className="primary-btn px-6 py-2.5 text-xs whitespace-nowrap">
                        Search
                    </button>
                    <div className="relative">
                        <button 
                            type="button" 
                            onClick={() => setShowFilters(!showFilters)}
                            className={`p-2.5 rounded-xl border transition-all shrink-0 flex items-center gap-2 ${
                                showFilters || statusFilter !== 'All' 
                                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-600' 
                                    : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-400 hover:text-blue-500'
                            }`}
                        >
                            <Filter size={18} />
                            {statusFilter !== 'All' && <span className="text-[10px] font-black uppercase tracking-tight pr-1">{statusFilter}</span>}
                        </button>

                        {showFilters && (
                            <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                                <p className="px-3 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 dark:border-neutral-800/50 mb-1">Filter by Status</p>
                                {['All', 'Settled', 'Pending', 'Failed', 'Under Review'].map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => {
                                            setStatusFilter(status);
                                            setShowFilters(false);
                                        }}
                                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between group ${
                                            statusFilter === status 
                                                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' 
                                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                                        }`}
                                    >
                                        {status}
                                        {statusFilter === status && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </form>
            </div>

            
            <div className="bento-card overflow-hidden">
                <div className="px-4 py-4 border-b border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-2 bg-slate-50/30 dark:bg-neutral-800/30">
                    <div className="flex flex-col min-w-0">
                        <h3 className="font-bold text-sm sm:text-lg truncate" style={{ color: 'var(--text-primary)' }}>Reward Registry</h3>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">{visibleRewards.length} Records Shown</p>
                    </div>
                    <button 
                        onClick={handleExportRegistry}
                        className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl border transition-all active:scale-95 shadow-sm hover:bg-slate-50 dark:hover:bg-neutral-800/50 shrink-0"
                        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    >
                        <Download size={14} className="text-blue-500" /> Export
                    </button>
                </div>
                <div className="overflow-x-auto -mx-6 px-6">
                    <table className="w-full text-left min-w-[600px] md:min-w-full">
                        <thead>
                            <tr className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-widest border-b dark:border-neutral-800">
                                <th className="px-4 py-4 w-12 text-center">SL</th>
                                <th className="px-4 py-4">Ticket</th>
                                <th className="px-4 py-4">Commuter</th>
                                <th className="px-4 py-4">Amount</th>
                                <th className="px-4 py-4">Status</th>
                                <th className="px-4 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y dark:divide-neutral-800">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="py-20 text-center text-slate-400 font-bold">
                                         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                         Loading records...
                                    </td>
                                </tr>
                            ) : visibleRewards.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="py-20 text-center text-slate-400 font-bold">No records found matching your selection.</td>
                                </tr>
                            ) : visibleRewards.map((reward, index) => (
                                <tr key={reward.rewardId} onClick={() => navigate(`/reward/${reward.rewardId}`, { state: { from: location.pathname } })} className="hover-row transition-all cursor-pointer">
                                    <td className="px-8 py-5 text-xs font-bold text-slate-400">{index + 1}</td>
                                    <td className="px-8 py-5">
                                        <p className="text-sm font-bold truncate max-w-[120px]" style={{ color: 'var(--text-primary)' }}>{reward.ticketId}</p>
                                        <p className="text-[10px] font-mono text-slate-400 dark:text-slate-500">{reward.rewardId}</p>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[10px] font-bold text-blue-600 uppercase">
                                                {reward.commuterName.charAt(0)}
                                            </div>
                                            <p className="text-sm font-bold truncate max-w-[150px]" style={{ color: 'var(--text-primary)' }}>{reward.commuterName}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-sm font-black" style={{ color: 'var(--text-primary)' }}>₹{reward.rewardAmount}</td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight
                                            ${reward.status === 'Settled' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 
                                              reward.status === 'Pending' ? 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' : 
                                              reward.status === 'Under Review' ? 'bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400' :
                                              'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'}`}>
                                            {reward.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button 
                                            onClick={(e) => { e.stopPropagation(); navigate(`/reward/${reward.rewardId}`, { state: { from: location.pathname } }); }}
                                            className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-4 py-2 rounded-xl transition-all"
                                        >
                                            Manage
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default RewardLookupPage;
