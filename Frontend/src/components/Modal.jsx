import React from 'react';
import { AlertCircle, X } from 'lucide-react';

const Modal = ({ isOpen, onClose, onConfirm, title, message, confirmText = "Confirm", cancelText = "Cancel", type = "danger" }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
            
            <div 
                className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md"
                onClick={onClose}
            ></div>

            <div className="relative w-full max-w-md bento-card shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-300 border-none">
                <button 
                    onClick={onClose}
                    className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>

                <div className="flex flex-col items-center text-center p-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                        type === 'danger' ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400' : 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
                    }`}>
                        <AlertCircle size={32} />
                    </div>

                    <h3 className="text-xl font-black mb-3 uppercase tracking-tighter" style={{ color: 'var(--text-primary)' }}>{title}</h3>
                    <p className="text-sm font-bold leading-relaxed mb-8 text-slate-500 dark:text-slate-400">
                        {message}
                    </p>

                    <div className="flex gap-3 w-full">
                        <button 
                            onClick={onClose}
                            className="flex-1 py-4 px-6 rounded-2xl text-sm font-bold modal-cancel-btn"
                        >
                            {cancelText}
                        </button>
                        <button 
                            onClick={() => {
                                onConfirm();
                                onClose();
                            }}
                            className="flex-1 py-4 px-6 primary-btn"
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
