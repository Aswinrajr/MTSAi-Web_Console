import { NavLink, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Package, 
    MessageSquare, 
    Users, 
    Settings, 
    LogOut,
    Plus,
    X
} from 'lucide-react';

const Sidebar = ({ theme, isOpen, setIsOpen }) => {
    const location = useLocation();
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Package size={20} />, label: 'Reward Lookup', path: '/lookup' },
        { icon: <MessageSquare size={20} />, label: 'Flagged Cases', path: '/flagged' },
        { icon: <Users size={20} />, label: 'Commuters', path: '/commuters' },
    ];

    const isDark = theme === 'dark';
    const cardBg = isDark ? 'rgba(6, 78, 59, 0.2)' : 'rgba(236, 253, 245, 1)';
    const cardBorder = isDark ? 'rgba(6, 78, 59, 0.4)' : 'rgba(209, 250, 229, 1)';
    const cardText = isDark ? '#34D399' : '#047857';

    return (
        <>
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] lg:hidden animate-in fade-in duration-300"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`flex flex-col transition-all duration-300 z-[70] shrink-0 border-r
                ${isOpen 
                    ? 'fixed inset-y-0 left-0 w-[240px] shadow-2xl translate-x-0' 
                    : 'fixed -translate-x-full lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:w-20 xl:w-64'}
            `}
            style={{ backgroundColor: 'var(--bg-sidebar)', borderColor: 'var(--border-color)' }}
        >
                
                <div className="p-4 lg:p-6 flex items-center justify-between lg:justify-center xl:justify-start gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shrink-0">
                            X
                        </div>
                        <span className="text-xl font-bold tracking-tight lg:hidden xl:block" style={{ color: 'var(--text-primary)' }}>MTSAI</span>
                    </div>

                    <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-rose-500 transition-colors" aria-label="Close menu">
                        <X size={24} />
                    </button>
                </div>

            <nav className="flex-1 px-3 lg:px-4 space-y-1 mt-6">
                {navItems.map((item, index) => {
                    const isRewardDetail = location.pathname.startsWith('/reward/');
                    const isActive = isRewardDetail 
                        ? (location.state?.from === item.path)
                        : (location.pathname === item.path);

                    return (
                        <NavLink 
                            key={index} 
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={`sidebar-link w-full flex justify-start lg:justify-center xl:justify-start ${isActive ? 'bg-emerald-700 text-white font-bold shadow-lg shadow-emerald-900/20' : ''}`}
                            title={item.label}
                        >
                            {item.icon}
                            <span className="lg:hidden xl:block">{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            
            <div className="mt-8 px-3 lg:px-4 pb-10 space-y-2">
                <div className="hidden xl:block p-5 rounded-3xl mb-8 relative overflow-hidden group border shadow-sm"
                     style={{ backgroundColor: cardBg, borderColor: cardBorder }}>
                    <div className="relative z-10 text-center">
                        <p className="text-[10px] font-black mb-3 font-['Inter'] uppercase tracking-widest" style={{ color: cardText }}>System Support 24/7</p>
                        <button className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all shadow-lg active:scale-95">
                            Get support
                        </button>
                    </div>
                </div>

                <div className="space-y-1">
                    <button className="sidebar-link w-full flex justify-start lg:justify-center xl:justify-start" title="Settings">
                        <Settings size={20} />
                        <span className="lg:hidden xl:block">Settings</span>
                    </button>
                    <button className="sidebar-link w-full flex justify-start lg:justify-center xl:justify-start text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/10" title="Sign Out">
                        <LogOut size={20} />
                        <span className="lg:hidden xl:block">Sign Out</span>
                    </button>
                </div>
            </div>
        </aside>
    </>
    );
};

export default Sidebar;
