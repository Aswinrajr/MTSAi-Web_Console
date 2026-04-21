import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldAlert, AlertTriangle, ArrowRight, Filter } from 'lucide-react';
import { searchRewards } from '../services/rewardService';

const FlaggedCasesPage = ({ dateFilter }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterType, setFilterType] = useState('ALL'); 

    useEffect(() => {
        let isMounted = true;
        const loadData = async () => {
            setLoading(true);
            try {
                const data = await searchRewards('', dateFilter?.start, dateFilter?.end);
                if (!isMounted) return;
                const flagged = data.filter(rewardRecord => rewardRecord.status === 'Failed' || rewardRecord.status === 'Under Review');
                setCases(flagged);
            } catch (err) {
                console.error(err);
            } finally {
                if (isMounted) setLoading(false);
            }
        };
        loadData();
        return () => { isMounted = false; };
    }, [dateFilter]);

    const displayedCases = cases.filter(rewardCase => {
        if (filterType === 'ALL') return true;
        if (filterType === 'FAILED') return rewardCase.status === 'Failed';
        if (filterType === 'REVIEW') return rewardCase.status === 'Under Review';
        return true;
    });



    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
            
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
                <div className={`p-4 sm:p-6 bento-card transition-all ${filterType === 'FAILED' ? 'ring-2 ring-rose-500 bg-rose-50/50' : 'border-rose-100'}`}>
                    <p className="text-[8px] sm:text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1 sm:mb-2">Failures</p>
                    <p className="text-xl sm:text-3xl font-black">{cases.filter(rewardCase => rewardCase.status === 'Failed').length}</p>
                </div>
                <div className={`p-4 sm:p-6 bento-card transition-all ${filterType === 'REVIEW' ? 'ring-2 ring-amber-500 bg-amber-50/50' : 'border-amber-100'}`}>
                    <p className="text-[8px] sm:text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1 sm:mb-2">Review</p>
                    <p className="text-xl sm:text-3xl font-black">{cases.filter(rewardCase => rewardCase.status === 'Under Review').length}</p>
                </div>
                <div className="p-4 sm:p-6 bento-card border-blue-100 dark:border-blue-900/30">
                    <p className="text-[8px] sm:text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1 sm:mb-2">Total</p>
                    <p className="text-xl sm:text-3xl font-black">{cases.length}</p>
                </div>
            </div>

            
            <div className="bento-card overflow-hidden">
                <div className="px-5 py-4 border-b dark:border-neutral-800 flex items-center justify-between gap-4 bg-slate-50/20 dark:bg-neutral-800/20">
                    <div className="min-w-0">
                        <h3 className="font-black text-sm sm:text-xl truncate" style={{ color: 'var(--text-primary)' }}>Escalated Queue</h3>
                    </div>
                    <div className="relative shrink-0">
                        <select 
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="appearance-none bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 px-4 py-2 pr-9 rounded-xl text-[10px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400 focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm cursor-pointer transition-all w-full min-w-[120px]"
                        >
                            <option value="ALL">All Cases</option>
                            <option value="FAILED">Failures Only</option>
                            <option value="REVIEW">Under Review</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                             <Filter size={12} />
                        </div>
                    </div>
                </div>

                <div className="divide-y dark:divide-neutral-800">
                    {loading ? (
                        <div className="py-20 text-center animate-pulse">
                            <div className="w-10 h-10 bg-slate-200 dark:bg-neutral-800 rounded-full mx-auto mb-4" />
                            <div className="h-4 w-32 bg-slate-200 dark:bg-neutral-800 mx-auto rounded-full" />
                        </div>
                    ) : displayedCases.length === 0 ? (
                        <div className="py-20 text-center text-slate-400 font-bold flex flex-col items-center gap-4">
                            <div className="p-4 bg-slate-50 dark:bg-neutral-900 rounded-full"><Filter size={32} /></div>
                            No cases found for this filter.
                        </div>
                    ) : displayedCases.map(rewardCase => (
                        <div key={rewardCase.rewardId} onClick={() => navigate(`/reward/${rewardCase.rewardId}`, { state: { from: location.pathname } })} className="p-4 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover-row transition-all cursor-pointer border-b dark:border-neutral-800/50">
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${rewardCase.status === 'Failed' ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400' : 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'}`}>
                                    <AlertTriangle size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-500 dark:text-slate-400 text-[9px] uppercase tracking-widest">{rewardCase.ticketId}</h4>
                                    <p className="font-black text-lg sm:text-xl" style={{ color: 'var(--text-primary)' }}>{rewardCase.commuterName}</p>
                                    <div className="flex flex-wrap gap-3 mt-1 items-center">
                                        <span className="text-[10px] font-bold py-1 px-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg">
                                            {rewardCase.rewardId}
                                        </span>
                                        <span className={`text-[9px] font-black uppercase tracking-tight ${rewardCase.status === 'Failed' ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                            {rewardCase.status === 'Failed' ? 'Bank Gateway Timeout' : 'Manual Review Req.'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between w-full sm:w-auto gap-4 sm:gap-10 sm:border-l sm:pl-10 dark:border-neutral-800">
                                <div className="text-left sm:text-right">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Amount</p>
                                    <p className="text-lg font-black">₹{rewardCase.rewardAmount}</p>
                                </div>
                                <button className="p-3.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-lg transition-all active:scale-95 group">
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FlaggedCasesPage;
