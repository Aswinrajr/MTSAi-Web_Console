import React, { useState, useEffect } from 'react';
import { Users, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { searchRewards } from '../services/rewardService';

const CommutersPage = ({ dateFilter }) => {
    const [commuters, setCommuters] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const data = await searchRewards('', dateFilter?.start, dateFilter?.end);
            
            const uniqueMap = {};
            data.forEach(rewardRecord => {
                if (!uniqueMap[rewardRecord.commuterName]) {
                    uniqueMap[rewardRecord.commuterName] = {
                        name: rewardRecord.commuterName,
                        city: rewardRecord.city,
                        mobile: rewardRecord.mobile,
                        count: 0,
                        totalReward: 0
                    };
                }
                uniqueMap[rewardRecord.commuterName].count += 1;
                uniqueMap[rewardRecord.commuterName].totalReward += rewardRecord.rewardAmount;
            });
            setCommuters(Object.values(uniqueMap));
            setLoading(false);
        };
        fetchData();
    }, [dateFilter]);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
            
            <div className="bento-card bg-gradient-to-br from-[#064E3B] to-[#065F46] text-white border-none relative overflow-hidden shadow-xl shadow-emerald-900/10">
                <div className="relative z-10 p-5 sm:p-10">
                    <h3 className="text-[10px] sm:text-sm font-black uppercase tracking-widest opacity-80">Commuter Registry</h3>
                    <p className="text-2xl sm:text-4xl font-black mt-1 sm:mt-2">{commuters.length} Unique Commuters</p>
                    <p className="hidden sm:block text-xs font-bold mt-4 opacity-70">Total engaged users within the current database snapshot.</p>
                </div>
                <Users className="absolute right-[-10px] bottom-[-10px] sm:right-[-20px] sm:bottom-[-20px] size-24 sm:size-48 opacity-10 rotate-12" />
            </div>
                                                                                                                        
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {loading ? (
                    [1,2,3,4,5,6].map(i => (
                        <div key={i} className="bento-card h-40 animate-pulse bg-slate-100 dark:bg-neutral-800" />
                    ))
                ) : commuters.map(commuter => (
                    <div key={commuter.name} className="bento-card p-4 sm:p-6 group hover:shadow-2xl transition-all cursor-pointer border-transparent hover:border-blue-500/20">
                        <div className="flex justify-between items-start mb-4 sm:mb-6">
                            <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-lg sm:text-xl font-black text-blue-600 group-hover:scale-110 transition-transform">
                                {commuter.name.charAt(0)}
                            </div>
                            <div className="text-right">
                                <span className="text-[8px] sm:text-[10px] font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md">Member</span>
                            </div>
                        </div>
                        
                        <div className="mb-4 sm:mb-6">
                            <h4 className="font-black text-base sm:text-lg group-hover:text-blue-500 transition-colors uppercase tracking-normal sm:tracking-tighter">{commuter.name}</h4>
                            <div className="flex items-center gap-2 text-slate-400 mt-1">
                                <MapPin size={10} />
                                <span className="text-[10px] sm:text-xs font-bold">{commuter.city}</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 sm:pt-6 border-t dark:border-neutral-800">
                             <div>
                                <p className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase">Rewards</p>
                                <p className="text-xs sm:text-sm font-black">{commuter.count} TXNS</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase">Total Worth</p>
                                <p className="text-xs sm:text-sm font-black text-emerald-500">₹{commuter.totalReward}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CommutersPage;
