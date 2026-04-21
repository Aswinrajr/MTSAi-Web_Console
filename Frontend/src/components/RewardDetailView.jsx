import React, { useState, useEffect, useCallback } from 'react';
import { 
    ArrowLeft, 
    Loader2, 
    Clock, 
    MessageSquare, 
    History,
    AlertCircle,
    CheckCircle,
    XCircle,
    RefreshCw,
    Smartphone,
    MapPin,
    Send,
    Shield,
    Activity,
    CreditCard,
    Copy
} from 'lucide-react';
import toast from 'react-hot-toast';
import { 
    getRewardDetails, 
    triggerManualRetry, 
    addSupportNote,
    toggleRewardReviewStatus
} from '../services/rewardService';
import { maskMobileNumber } from '../utils/formatters';
import Modal from './Modal';

const RewardDetailView = ({ rewardId, theme, onBack }) => {
    const [reward, setReward] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [noteText, setNoteText] = useState('');
    const [isActionPending, setIsActionPending] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        let isMounted = true;
        const fetchRecordDetails = async () => {
            setIsLoading(true);
            try {
                const data = await getRewardDetails(rewardId);
                if (!isMounted) return;
                setReward(data);
            } catch (error) {
                toast.error('Unable to retrieve transaction details');
                onBack();
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        fetchRecordDetails();
        return () => { isMounted = false; };
    }, [rewardId, onBack]);

    const handleManualRetryInput = () => {
        setIsModalOpen(true);
    };

    const confirmRewardRetry = async () => {
        setIsActionPending(true);
        try {
            const result = await triggerManualRetry(rewardId);
            setReward(result.updatedRecord);
            toast.success('Retry sequence triggered successfully');
        } catch (error) {
            toast.error('Failed to initiate manual retry');
        } finally {
            setIsActionPending(false);
        }
    };

    const handleToggleReviewStatus = async () => {
        setIsActionPending(true);
        try {
            const result = await toggleRewardReviewStatus(rewardId);
            setReward(result.updatedRecord);
            
            const actionMessage = result.updatedRecord.status === 'Under Review' 
                ? 'Case flagged for manual oversight' 
                : 'Review flag cleared';
            toast.success(actionMessage);
        } catch (error) {
            toast.error('Could not update review status');
        } finally {
            setIsActionPending(false);
        }
    };

    const handleCopy = (text, label) => {
        navigator.clipboard.writeText(text);
        toast.success(`${label} copied to clipboard`);
    };

    const handleSubmitNote = async (e) => {
        e.preventDefault();
        if (!noteText.trim()) {
            toast.error('Please type a note first');
            return;
        }

        setIsActionPending(true);
        try {
            const result = await addSupportNote(rewardId, noteText);
            setReward(result.updatedRecord);
            setNoteText('');
            toast.success('Internal note appended to record');
        } catch (error) {
            toast.error('Failed to save technical note');
        } finally {
            setIsActionPending(false);
        }
    };

    const formatDate = (isoString) => {
        return new Date(isoString).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-32 space-y-6">
                <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
                <p className="text-sm font-bold text-emerald-900/40 uppercase tracking-widest">Fetching Transaction Data...</p>
            </div>
        );
    }

    if (!reward) return null;

    const isCurrentlyUnderReview = reward.status === 'Under Review';
    const textPrimary = theme === 'dark' ? '#FFFFFF' : undefined;
    const textSecondary = theme === 'dark' ? '#94A3B8' : undefined;

    return (
        <div className="space-y-10 max-w-6xl mx-auto pb-20 animate-draw-in">
            <Modal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={confirmRewardRetry}
                title="Trigger Manual Retry?"
                message="This will immediately initiate a new disbursement request to the bank gateway. Are you sure you wish to proceed?"
                confirmText="Yes, Retry Now"
                type="danger"
            />
            
            <header className="flex items-center justify-between">
                <button 
                    onClick={onBack}
                    className="flex items-center gap-3 text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors group"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
                    Back to Operations
                </button>
                
                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Transaction Status</span>
                    <div className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 border ${
                        reward.status === 'Settled' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20' : 
                        reward.status === 'Failed' ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-500/20' : 
                        'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-500/20'
                    }`}>
                        <div className={`w-2 h-2 rounded-full ${
                            reward.status === 'Settled' ? 'bg-emerald-500' : 
                            reward.status === 'Failed' ? 'bg-rose-500' : 'bg-amber-500'
                        }`}></div>
                        {reward.status}
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-1 space-y-10">
                    <section className="bento-card">
                        <div className="flex flex-col items-center text-center pb-8 border-b border-slate-100 dark:border-neutral-800">
                            <div className="w-20 h-20 bg-emerald-900 rounded-3xl flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl shadow-emerald-900/10">
                                {reward.commuterName.charAt(0)}
                            </div>
                            <h2 className="text-2xl font-black mb-1" style={{ color: textPrimary }}>{reward.commuterName}</h2>
                            <p className="text-xs font-bold text-emerald-600 flex items-center gap-2 justify-center">
                                <MapPin size={12} /> {reward.city}, India
                            </p>
                        </div>

                        <div className="py-8 space-y-6">
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-bold uppercase text-[10px] tracking-widest" style={{ color: textSecondary }}>Mobile Number</span>
                                <span className="font-bold" style={{ color: textPrimary }}>{maskMobileNumber(reward.mobile)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm group/row">
                                <span className="font-bold uppercase text-[10px] tracking-widest" style={{ color: textSecondary }}>Reward ID</span>
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-emerald-600 dark:text-emerald-400 text-xs font-bold">{reward.rewardId}</span>
                                    <button onClick={() => handleCopy(reward.rewardId, 'Reward ID')} className="text-slate-300 dark:text-slate-600 hover:text-emerald-500 transition-colors">
                                        <Copy size={12} />
                                    </button>
                                </div>
                            </div>
                            <div className="flex justify-between items-center text-sm group/row">
                                <span className="font-bold uppercase text-[10px] tracking-widest" style={{ color: textSecondary }}>Ticket ID</span>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold" style={{ color: textPrimary }}>{reward.ticketId}</span>
                                    <button onClick={() => handleCopy(reward.ticketId, 'Ticket ID')} className="text-slate-300 dark:text-slate-600 hover:text-emerald-500 transition-colors">
                                        <Copy size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 flex items-center justify-between border-t border-slate-100 dark:border-neutral-800">
                            <div>
                                <p className="text-[10px] font-black uppercase mb-1 tracking-widest" style={{ color: textSecondary }}>Disbursement Amount</p>
                                <p className="text-4xl font-black tracking-tighter" style={{ color: textPrimary }}>₹{reward.rewardAmount}</p>
                            </div>
                            <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-black uppercase rounded-lg">
                                {reward.rewardType}
                            </div>
                        </div>
                    </section>
                    
                    <section className="bento-card">
                        <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-6">
                            <Activity size={16} className="text-blue-500" /> Support Actions
                        </h3>
                        
                        <div className="space-y-4">
                            <button 
                                onClick={handleManualRetryInput}
                                disabled={isActionPending}
                                className="w-full h-14 primary-btn"
                            >
                                <RefreshCw className={isActionPending ? 'animate-spin' : ''} size={18} />
                                Trigger Manual Retry
                            </button>

                            <button 
                                onClick={handleToggleReviewStatus}
                                disabled={isActionPending}
                                className={`w-full h-14 rounded-2xl flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest transition-all ${
                                    isCurrentlyUnderReview 
                                        ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' 
                                        : 'bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                                }`}
                            >
                                <Shield size={18} />
                                {isCurrentlyUnderReview ? 'Clear Review Flag' : 'Mark Under Review'}
                            </button>
                            
                            <p className="text-[9px] text-center text-slate-400 font-bold uppercase leading-relaxed italic pt-2">
                                Every action is logged for full audit visibility.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-2 space-y-10">
                    <section className="bento-card">
                        <div className="flex items-center justify-between mb-10 border-b border-slate-100 dark:border-neutral-800 pb-6">
                            <h3 className="text-xl font-black flex items-center gap-3 tracking-tight" style={{ color: textPrimary }}>
                                <History size={22} className="text-emerald-500" /> Transaction Timeline
                            </h3>
                            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: textSecondary }}>{reward.history.length} events logged</span>
                        </div>
                        
                        <div className="relative space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200 dark:before:bg-neutral-700">
                            {reward.history.slice().reverse().map((event, idx) => (
                                <div key={idx} className="relative pl-10 group">
                                    <div className={`absolute top-1 left-[5px] w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900 transition-transform group-hover:scale-125 z-10 ${
                                        event.event.includes('Failed') ? 'bg-rose-500' : 'bg-emerald-500'
                                    }`}></div>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="space-y-1">
                                            <p className="text-lg font-black group-hover:text-emerald-600 transition-colors" style={{ color: textPrimary }}>{event.event}</p>
                                            <p className="text-xs font-bold flex items-center gap-2" style={{ color: textSecondary }}>
                                                <Clock size={12} /> {formatDate(event.timestamp)}
                                            </p>
                                        </div>
                                        <div className="px-3 py-1 bg-slate-100 dark:bg-neutral-800 rounded-lg text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest border border-transparent dark:border-neutral-700">
                                            Action Taken By: {event.actor || 'System'}
                                        </div>
                                    </div>
                                    {event.reason && (
                                        <div className="mt-4 px-5 py-3 bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 rounded-xl text-rose-700 dark:text-rose-400 text-xs font-bold flex items-center gap-3 italic">
                                            <AlertCircle size={14} className="shrink-0" /> Reason: {event.reason}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    
                    <section className="bento-card">
                         <div className="flex items-center justify-between mb-10 border-b border-slate-100 dark:border-neutral-800 pb-6">
                            <h3 className="text-xl font-black flex items-center gap-3 tracking-tight" style={{ color: textPrimary }}>
                                <MessageSquare size={22} className="text-emerald-500" /> Internal Notes
                            </h3>
                            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: textSecondary }}>{reward.notes.length} observations</span>
                        </div>

                        <form onSubmit={handleSubmitNote} className="space-y-4 mb-10">
                            <textarea 
                                className="w-full bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-2xl p-6 text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm min-h-[120px] resize-none text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                placeholder="Enter technical observations or reasoning for manual override..."
                                value={noteText}
                                onChange={(e) => setNoteText(e.target.value)}
                            ></textarea>
                            <div className="flex justify-end">
                                <button 
                                    type="submit"
                                    disabled={isActionPending}
                                    className="h-14 px-10 primary-btn disabled:opacity-50"
                                >
                                    <Send size={16} /> Add Note
                                </button>
                            </div>
                        </form>

                        <div className="space-y-6">
                            {reward.notes.slice().reverse().map((note, idx) => (
                                <div key={idx} className="p-6 bg-slate-50 dark:bg-neutral-800/30 rounded-2xl border border-slate-100 dark:border-neutral-700 hover:border-emerald-200 dark:hover:border-emerald-800 transition-colors group">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-black text-[10px]">
                                                {note.author.charAt(0)}
                                            </div>
                                            <p className="text-sm font-black text-slate-900 dark:text-white">{note.author}</p>
                                        </div>
                                        <span className="text-[10px] font-bold" style={{ color: textSecondary }}>{formatDate(note.timestamp)}</span>
                                     </div>
                                     <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold italic">
                                         "{note.content}"
                                     </p>
                                 </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default RewardDetailView;
