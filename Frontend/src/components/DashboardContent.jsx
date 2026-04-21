import React, { useState, useEffect } from 'react';
import { 
    Users, 
    ArrowUpRight, 
    ArrowDownRight, 
    TrendingUp, 
    CreditCard, 
    CheckCircle2, 
    DollarSign,
    Box,
    RefreshCcw,
    AlertCircle,
    Activity,
    Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
    getDashboardStats, 
    searchRewards 
} from '../services/rewardService';

const StatCard = ({ title, value, change, trend, icon: Icon, unit = '', color = 'blue' }) => (
    <div className="bento-card flex flex-col justify-between group hover:border-blue-500/50">
        <div className="flex justify-between items-start">
            <span className="stat-label uppercase tracking-wider text-[10px] font-black">{title}</span>
            <div className={`p-2 rounded-lg border border-slate-100 dark:border-slate-800 group-hover:scale-110 transition-transform`}>
                <Icon size={16} className={
                    color === 'red' ? 'text-rose-500' : 
                    color === 'green' ? 'text-emerald-500' : 
                    color === 'orange' ? 'text-amber-500' : 
                    'text-blue-500'
                } />
            </div>
        </div>
        <div>
            <div className="flex items-end gap-1">
                <span className="stat-value">{unit}{value}</span>
            </div>
            <div className={`flex items-center gap-1 text-[10px] font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {change} <span className="text-slate-400 font-medium">vs last period</span>
            </div>
        </div>
    </div>
);

const ChartCircle = ({ percentage, color, label, centerText, icon: Icon }) => (
    <div className="flex flex-col items-center gap-4">
        <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
                <circle cx="80" cy="80" r="70" fill="transparent" stroke="currentColor" strokeWidth="12" className="text-slate-100 dark:text-slate-800" />
                <circle 
                    cx="80" cy="80" r="70" fill="transparent" stroke={color} strokeWidth="12" 
                    strokeDasharray={440} strokeDashoffset={440 - (440 * percentage) / 100}
                    strokeLinecap="round" className="transition-all duration-1000"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>{centerText || percentage + '%'}</span>
                 <span className="text-[10px] font-bold text-slate-400 uppercase">{label}</span>
            </div>
        </div>
    </div>
);

const DashboardContent = ({ dateFilter }) => {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [recentRewards, setRecentRewards] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 60));

            const [statsData, rewardsData] = await Promise.all([
                getDashboardStats(),
                searchRewards('') 
            ]);

            setStats(statsData);
            setRecentRewards(rewardsData.slice(0, 5)); 
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [dateFilter]);

    if (loading && !stats) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    const settledPercent = stats ? Math.round((stats.disbursed / stats.totalVolume) * 100) : 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 animate-in fade-in duration-700">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 col-span-12 gap-6">
                <StatCard title="Total Rewards" value={stats?.totalVolume || 0} change={dateFilter.label === 'Today' ? 'Live' : '12%'} trend="up" icon={Activity} />
                <StatCard title="Settled" value={stats?.disbursed || 0} change="8.4%" trend="up" icon={CheckCircle2} color="green" />
                <StatCard title="Pending" value={stats?.queued || 0} change="In Queue" trend="up" icon={RefreshCcw} color="blue" />
                <StatCard title="Under Review" value={stats?.flagged || 0} change="Action" trend="down" icon={Clock} color="orange" />
                <StatCard title="Failed Volume" value={stats?.failed || 0} change="2.1%" trend="down" icon={AlertCircle} color="red" />
                <StatCard title="Total Payout" value={stats?.disbursedAmount?.toLocaleString() || 0} unit="₹" change="15%" trend="up" icon={DollarSign} color="green" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 col-span-12 gap-6">
                <div className="bento-card flex flex-col items-center justify-center relative min-h-[300px]">
                    <div className="absolute top-6 left-6 flex flex-col">
                        <span className="stat-label uppercase tracking-wider text-[10px] font-black">Success Rate</span>
                        <span className="stat-value">{settledPercent}%</span>
                    </div>
                    <ChartCircle percentage={settledPercent} color="#10B981" label="Disbursed" icon={CheckCircle2} />
                    <div className="mt-4 text-xs font-bold text-slate-400">Target: 95%</div>
                </div>

                <div className="bento-card flex flex-col items-center justify-center relative min-h-[300px]">
                    <div className="absolute top-6 left-6 flex flex-col">
                        <span className="stat-label uppercase tracking-wider text-[10px] font-black">System Load</span>
                        <span className="stat-value">Normal</span>
                    </div>
                    <ChartCircle percentage={stats ? Math.round((stats.queued / stats.totalVolume) * 100) : 0} color="#3B82F6" label="Processing" icon={RefreshCcw} />
                     <div className="mt-4 text-xs font-bold text-slate-400">Queue: {stats?.queued} Pending</div>
                </div>
            </div>

            
            <div className="col-span-12 bento-card">
                 <div className="flex justify-between items-center mb-8">
                    <div className="flex flex-col">
                        <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Recent Disbursals</h3>
                        <p className="text-xs text-slate-400 font-medium">Real-time update from payment gateway</p>
                    </div>
                    <button 
                        onClick={fetchData} 
                        disabled={loading}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all border border-slate-100 dark:border-slate-800 group disabled:opacity-50"
                    >
                        <RefreshCcw size={14} className={`text-slate-400 group-hover:text-blue-500 transition-colors ${loading ? 'animate-spin text-blue-500' : ''}`} />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500" style={{ color: 'var(--text-secondary)' }}>Sync Data</span>
                    </button>
                </div>
                <div className="overflow-x-auto -mx-6 px-6">
                    <table className="w-full text-left min-w-[600px] md:min-w-full">
                        <thead>
                                <tr className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-widest border-b" style={{ borderColor: 'var(--border-color)' }}>
                                    <th className="pb-4 w-12">SL</th>
                                    <th className="pb-4">Ticket</th>
                                    <th className="pb-4 hidden lg:table-cell">Reward ID</th>
                                    <th className="pb-4">Commuter</th>
                                    <th className="pb-4 text-center">Status</th>
                                    <th className="pb-4 text-right pr-4">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
                                {recentRewards.map((reward, i) => (
                                    <tr key={reward.rewardId} onClick={() => navigate(`/reward/${reward.rewardId}`)} className="group hover-row transition-all cursor-pointer border-b dark:border-white/5">
                                        <td className="py-5 text-[10px] font-bold text-slate-400">{i + 1}</td>
                                        <td className="py-5">
                                            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[11px] font-bold text-slate-600 dark:text-slate-400 whitespace-nowrap">
                                                {reward.ticketId}
                                            </span>
                                        </td>
                                    <td className="py-5 text-sm font-mono text-slate-400 hidden lg:table-cell">{reward.rewardId}</td>
                                    <td className="py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white uppercase shrink-0">
                                                {reward.commuterName.charAt(0)}
                                            </div>
                                            <div className="max-w-[120px] md:max-w-none">
                                                <p className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>{reward.commuterName}</p>
                                                <p className="text-[10px] font-medium text-slate-400 truncate">{reward.city}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-5 text-center">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider
                                            ${reward.status === 'Settled' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 
                                              reward.status === 'Pending' ? 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' : 
                                              'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'}`}>
                                            {reward.status}
                                        </span>
                                    </td>
                                    <td className="py-5 text-sm font-black text-right whitespace-nowrap pr-4" style={{ color: 'var(--text-primary)' }}>
                                        ₹{reward.rewardAmount}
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

export default DashboardContent;
