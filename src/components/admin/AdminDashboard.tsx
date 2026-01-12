import React, { useState, useEffect } from 'react';
import Logo from '../common/Logo';
import { useSiteConfig } from '../../context/SiteConfigContext';
import { SiteConfig, StudyPathCourse, CommunalPost, CommunalDisplayFormat, Service, Location, AdminTab, AdminUser } from '../../types';
import ChevronDownIcon from '../common/icons/ChevronDownIcon';
import BookOpenIcon from '../common/icons/BookOpenIcon';
import LinkIcon from '../common/icons/LinkIcon';

interface AdminDashboardProps {
    onLogout: () => void;
}




// ════════════════════════════════════════════════════════════════════════════
// 🎨 ICONOS SVG INLINE
// ════════════════════════════════════════════════════════════════════════════
const Icons = {
    Dashboard: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
    ),
    Content: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
    ),
    Course: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
        </svg>
    ),
    Community: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
    ),
    Settings: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    ),
    Logout: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
        </svg>
    ),
    Save: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
    Plus: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
    ),
    Trash: () => (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
    ),
    Services: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
        </svg>
    ),
    Users: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
    ),
    Check: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    ),
    MapPin: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    ),
    Moon: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
        </svg>
    ),
    Sun: () => (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
        </svg>
    ),
};

// ════════════════════════════════════════════════════════════════════════════
// 📦 COMPONENTES DE UI REUTILIZABLES
// ════════════════════════════════════════════════════════════════════════════
const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; subtitle?: string; action?: React.ReactNode }> =
    ({ children, className = '', title, subtitle, action }) => (
        <div className={`bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-white/10 shadow-sm transition-all duration-300 hover:shadow-md/10 ${className}`}>
            {(title || action) && (
                <div className="px-6 py-5 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
                    <div>
                        {title && <h3 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight">{title}</h3>}
                        {subtitle && <p className="text-[10.5px] text-gray-500 dark:text-gray-400 mt-1 font-medium">{subtitle}</p>}
                    </div>
                    {action}
                </div>
            )}
            <div className="p-6">{children}</div>
        </div>
    );

const Input: React.FC<{ label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; className?: string }> =
    ({ label, value, onChange, type = 'text', placeholder, className = '' }) => (
        <div className={className}>
            <label className="block text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2.5 ml-1">{label}</label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-4 py-3 bg-gray-50/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-xs text-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none placeholder:text-gray-400 dark:placeholder:text-gray-600"
            />
        </div>
    );

const TextArea: React.FC<{ label: string; value: string; onChange: (v: string) => void; rows?: number; className?: string }> =
    ({ label, value, onChange, rows = 4, className = '' }) => (
        <div className={className}>
            <label className="block text-[9px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">{label}</label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                rows={rows}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-xs text-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none resize-none"
            />
        </div>
    );

const Select: React.FC<{ label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; className?: string }> =
    ({ label, value, onChange, options, className = '' }) => (
        <div className={className}>
            <label className="block text-[9px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">{label}</label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-xs text-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
            >
                {options.map(opt => <option key={opt.value} value={opt.value} className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs">{opt.label}</option>)}
            </select>
        </div>
    );

const Button: React.FC<{ children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; size?: 'sm' | 'md' | 'lg'; className?: string; disabled?: boolean; icon?: React.ReactNode }> =
    ({ children, onClick, variant = 'primary', size = 'md', className = '', disabled, icon }) => {
        const variants = {
            primary: 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25',
            secondary: 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20',
            danger: 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20',
            ghost: 'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5',
        };
        const sizes = {
            sm: 'px-3 py-1.5 text-[7.5px] sm:text-[9px]',
            md: 'px-4 py-2.5 text-[9px] sm:text-[10.5px]',
            lg: 'px-6 py-3 text-[10.5px] sm:text-xs'
        };
        return (
            <button
                onClick={onClick}
                disabled={disabled}
                className={`inline-flex items-center justify-center gap-2 font-black uppercase tracking-widest rounded-xl transition-all duration-300 break-words whitespace-normal text-center ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5 active:translate-y-0'} ${className}`}
            >
                {icon && <span className="shrink-0">{icon}</span>}
                <span className="leading-tight">{children}</span>
            </button>
        );
    };

const StatCard: React.FC<{ label: string; value: string | number; icon: React.ReactNode; color: string }> = ({ label, value, icon, color }) => (
    <div className={`bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-white/5 shadow-sm transition-all hover:shadow-md group`}>
        <div className="flex items-center justify-between">
            <div>
                <p className="text-gray-400 dark:text-gray-500 text-[9px] font-bold uppercase tracking-widest">{label}</p>
                <p className="text-[22.5px] font-black mt-2 text-gray-900 dark:text-white">{value}</p>
            </div>
            <div className={`w-14 h-14 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-current/10 group-hover:scale-110 transition-transform duration-300`}>
                {icon}
            </div>
        </div>
    </div>
);

// ════════════════════════════════════════════════════════════════════════════
// 📝 EDITOR DE CURSOS
// ════════════════════════════════════════════════════════════════════════════
const CourseEditor: React.FC<{ course: StudyPathCourse; allCourses: StudyPathCourse[]; onUpdate: (c: StudyPathCourse) => void; onDelete: (id: string) => void }> =
    React.memo(({ course, allCourses, onUpdate, onDelete }) => {
        const [isOpen, setIsOpen] = useState(false);
        const [data, setData] = useState(course);

        useEffect(() => { setData(course); }, [course]);

        const update = (field: keyof StudyPathCourse, value: any) => {
            const updated = { ...data, [field]: value };
            setData(updated);
            onUpdate(updated);
        };

        return (
            <div className={`bg-white dark:bg-gray-900 border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'ring-2 ring-blue-500 shadow-xl border-transparent scale-[1.01]' : 'border-gray-100 dark:border-white/5 hover:border-blue-200 dark:hover:border-blue-500/30 hover:shadow-md'}`}>
                <div className="px-6 py-5 flex items-center justify-between cursor-pointer group" onClick={() => setIsOpen(!isOpen)}>
                    <div className="flex items-center gap-5">
                        <div className="relative">
                            <img src={course.imageUrl} alt="" className="w-14 h-14 rounded-2xl object-cover border border-gray-100 dark:border-white/10 shadow-sm" />
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-600 text-white text-[7.5px] font-bold rounded-lg flex items-center justify-center border-2 border-white dark:border-gray-900 shadow-sm">
                                {allCourses.indexOf(course) + 1}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-xs">{course.title}</h4>
                            <div className="flex items-center gap-2 mt-1.5">
                                <span className="text-[7.5px] px-2 py-0.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg font-black uppercase tracking-wider">{course.stage}</span>
                                <span className="text-[7.5px] px-2 py-0.5 bg-gray-50 dark:bg-white/5 text-gray-400 dark:text-gray-500 rounded-lg font-bold uppercase tracking-wider">{course.category || 'Sin Categoría'}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                if (confirm('¿Estás seguro de que deseas eliminar este curso? Esta acción no se puede deshacer.')) {
                                    onDelete(course.id);
                                }
                            }}
                            className="p-2.5 text-gray-300 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
                            title="Eliminar curso"
                        >
                            <Icons.Trash />
                        </button>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-blue-600 text-white rotate-180' : 'bg-gray-50 dark:bg-white/5 text-gray-400 dark:text-gray-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-500/20 group-hover:text-blue-600 dark:group-hover:text-blue-400'}`}>
                            <ChevronDownIcon className="w-5 h-5" />
                        </div>
                    </div>
                </div>
                {isOpen && (
                    <div className="px-6 py-8 border-t border-gray-100 bg-gray-50/30 animate-fade-in-down">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <Input label="Título del Curso" value={data.title} onChange={(v) => update('title', v)} />
                                <div className="grid grid-cols-2 gap-4">
                                    <Select label="Etapa de Formación" value={data.stage} onChange={(v) => update('stage', v)}
                                        options={[{ value: 'Tronco Común', label: 'Tronco Común' }, { value: 'Introducción', label: 'Introducción' }, { value: 'Intermedio', label: 'Intermedio' }, { value: 'Avanzado', label: 'Avanzado' }]} />
                                    <Input label="Categoría" value={data.category || ''} onChange={(v) => update('category', v)} placeholder="Ej: Robótica" />
                                </div>
                                <Input label="URL de Imagen (Thumbnail)" value={data.imageUrl} onChange={(v) => update('imageUrl', v)} />
                            </div>
                            <div className="space-y-6">
                                <TextArea label="Objetivo y Descripción" value={data.objective} onChange={(v) => update('objective', v)} rows={6} />

                                <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-white/5">
                                    <div>
                                        <h5 className="font-bold text-gray-900 dark:text-white text-xs">Disponibilidad del Curso</h5>
                                        <p className="text-[10px] text-gray-500 dark:text-gray-400">Si se desactiva, mostrará "Cupos Agotados"</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={data.isAvailable !== false} // Default to true if undefined
                                            onChange={(e) => update('isAvailable', e.target.checked)}
                                        />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    });

// ════════════════════════════════════════════════════════════════════════════
// 📱 EDITOR DE POSTS COMUNALES
// ════════════════════════════════════════════════════════════════════════════
const PostEditor: React.FC<{ post: CommunalPost; onUpdate: (p: CommunalPost) => void; onDelete: (id: string) => void }> = ({ post, onUpdate, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [data, setData] = useState(post);
    const [loading, setLoading] = useState(false);

    const update = (field: keyof CommunalPost, value: any) => {
        const updated = { ...data, [field]: value };
        setData(updated);
        onUpdate(updated);
    };

    const parseUrl = async () => {
        if (!data.url) return;
        setLoading(true);
        let url = data.url.trim().replace(/&amp;/g, '&');
        let type: 'image' | 'video' = 'image';
        let platform: CommunalPost['platform'];

        if (url.includes('<blockquote') || url.includes('<iframe')) {
            const match = url.match(/href=["'](https?:\/\/[^"']+)["']/) || url.match(/src=["']([^"']+)["']/);
            if (match) url = match[1];
        }

        try {
            const u = new URL(url);
            ['utm_source', 'utm_campaign', 'igsh'].forEach(p => u.searchParams.delete(p));
            url = u.toString();
        } catch { }

        if (url.includes('youtube.com') || url.includes('youtu.be')) {
            type = 'video'; platform = 'youtube';
            const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
            if (m) url = `https://www.youtube-nocookie.com/embed/${m[1]}`;
        } else if (url.includes('instagram.com')) {
            type = 'video'; platform = 'instagram';
            const m = url.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/);
            if (m) url = `https://www.instagram.com/${url.includes('/reel/') ? 'reel' : 'p'}/${m[1]}/embed/`;
        } else if (url.includes('tiktok.com')) {
            type = 'video'; platform = 'tiktok';
            const m = url.match(/video\/(\d+)/);
            if (m) url = `https://www.tiktok.com/embed/v2/${m[1]}`;
        } else if (url.match(/\.(jpg|jpeg|png|gif|webp)/i)) {
            type = 'image';
        }

        const updated = { ...data, url, type, platform, aspectRatio: type === 'video' ? (platform === 'tiktok' ? 9 / 16 : 16 / 9) : 16 / 9 };
        setData(updated);
        onUpdate(updated);
        setLoading(false);
    };

    return (
        <div className={`bg-white dark:bg-gray-900 border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'ring-2 ring-blue-500 shadow-xl border-transparent scale-[1.01]' : 'border-gray-100 dark:border-white/5 hover:border-blue-200 dark:hover:border-blue-500/30 hover:shadow-md'}`}>
            <div className="px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-5 cursor-pointer flex-1 group" onClick={() => setIsOpen(!isOpen)}>
                    <div className="w-16 h-16 bg-gray-100 dark:bg-white/5 rounded-2xl overflow-hidden flex items-center justify-center border border-gray-100 dark:border-white/10 shadow-inner shrink-0">
                        {data.type === 'image' && data.url ? <img src={data.url} className="w-full h-full object-cover" /> :
                            <div className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500">
                                <Icons.Content />
                                <span className="text-[6px] font-black uppercase tracking-tighter">{data.platform || 'VIDEO'}</span>
                            </div>
                        }
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-xs">{data.title || 'Nueva Publicación'}</h4>
                        <div className="flex items-center gap-3 mt-2">
                            <span className={`text-[7.5px] px-2 py-0.5 rounded-lg font-black uppercase tracking-wider ${data.type === 'video' ? 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400' : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'}`}>
                                {data.platform || data.type}
                            </span>
                            <span className="text-[7.5px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest">{data.date || 'Sin Fecha'}</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={() => onDelete(post.id)} className="p-2.5 text-gray-300 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all">
                        <Icons.Trash />
                    </button>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-blue-600 text-white rotate-180' : 'bg-gray-50 dark:bg-white/5 text-gray-400 dark:text-gray-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-500/20 group-hover:text-blue-600 dark:group-hover:text-blue-400'}`} onClick={() => setIsOpen(!isOpen)}>
                        <ChevronDownIcon className="w-5 h-5" />
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="px-6 py-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/30 dark:bg-black/20 animate-fade-in-down">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <Input label="Título de la Publicación" value={data.title} onChange={(v) => update('title', v)} />
                            <Input label="Fecha de Publicación" value={data.date} onChange={(v) => update('date', v)} type="date" />
                            <div>
                                <label className="block text-[7.5px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Origen del Contenido (URL)</label>
                                <div className="relative">
                                    <input value={data.url} onChange={(e) => update('url', e.target.value)} onBlur={parseUrl}
                                        placeholder="Link de YouTube, Instagram, TikTok o Imagen..."
                                        className="w-full px-5 py-3.5 pr-12 bg-white border border-gray-200 rounded-xl text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none" />
                                    {loading && <div className="absolute right-4 top-1/2 -translate-y-1/2"><div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>}
                                </div>
                                {data.platform && <p className="text-[7.5px] text-blue-500 font-bold mt-2 ml-1 uppercase tracking-widest">✓ Detectado: {data.platform}</p>}
                            </div>
                        </div>
                        <div className="space-y-6">
                            <TextArea label="Pie de Foto / Descripción" value={data.description} onChange={(v) => update('description', v)} rows={5} />

                            {data.url && (
                                <div className="rounded-2xl overflow-hidden border border-gray-200 bg-black aspect-video flex items-center justify-center shadow-lg">
                                    {data.type === 'image' ? (
                                        <img src={data.url} className="w-full h-full object-contain" alt="Vista previa" />
                                    ) : (
                                        <iframe src={data.url} className="w-full h-full" allowFullScreen />
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ════════════════════════════════════════════════════════════════════════════
// 🛠️ EDITOR DE SERVICIOS
// ════════════════════════════════════════════════════════════════════════════
const ServiceIcons: Record<Service['icon'], React.FC<{ className?: string }>> = {
    cloud: ({ className }) => (
        <svg className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        </svg>
    ),
    server: ({ className }) => (
        <svg className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 17.25v-.228a4.5 4.5 0 00-.12-1.03l-2.268-9.64a3.375 3.375 0 00-3.285-2.602H7.923a3.375 3.375 0 00-3.285 2.602l-2.268 9.64a4.5 4.5 0 00-.12 1.03v.228m19.5 0a3 3 0 01-3 3H5.25a3 3 0 01-3-3m19.5 0a3 3 0 00-3-3H5.25a3 3 0 00-3 3m16.5 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008z" />
        </svg>
    ),
    wifi: ({ className }) => (
        <svg className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
        </svg>
    ),
    support: ({ className }) => (
        <svg className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
        </svg>
    ),
    database: ({ className }) => (
        <svg className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
    ),
    shield: ({ className }) => (
        <svg className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
    ),
    code: ({ className }) => (
        <svg className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
        </svg>
    ),
    network: ({ className }) => (
        <svg className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </svg>
    ),
};

const ServiceEditor: React.FC<{ service: Service; onUpdate: (s: Service) => void; onDelete: (id: string) => void }> = ({ service, onUpdate, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [data, setData] = useState(service);
    const [newFeature, setNewFeature] = useState('');

    useEffect(() => { setData(service); }, [service]);

    const update = (field: keyof Service, value: any) => {
        const updated = { ...data, [field]: value };
        setData(updated);
        onUpdate(updated);
    };

    const addFeature = () => {
        if (!newFeature.trim()) return;
        const updated = { ...data, features: [...data.features, newFeature.trim()] };
        setData(updated);
        onUpdate(updated);
        setNewFeature('');
    };

    const removeFeature = (index: number) => {
        const updated = { ...data, features: data.features.filter((_, i) => i !== index) };
        setData(updated);
        onUpdate(updated);
    };

    const IconComponent = ServiceIcons[data.icon] || ServiceIcons.server;
    const iconOptions: { value: Service['icon']; label: string }[] = [
        { value: 'cloud', label: '☁️ Nube' },
        { value: 'server', label: '🖥️ Servidor' },
        { value: 'wifi', label: '📶 Internet' },
        { value: 'support', label: '🔧 Soporte' },
        { value: 'database', label: '💾 Base de Datos' },
        { value: 'shield', label: '🛡️ Seguridad' },
        { value: 'code', label: '💻 Desarrollo' },
        { value: 'network', label: '🔗 Red' },
    ];

    return (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
            <div className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-5 cursor-pointer flex-1 group" onClick={() => setIsOpen(!isOpen)}>
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                        <IconComponent className="w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-[12px]">{data.title || 'Nuevo Servicio'}</h4>
                        <span className="text-[9px] px-2 py-0.5 bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 rounded-full font-medium">
                            {data.features.length} características
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="danger" size="sm" onClick={() => onDelete(service.id)} icon={<Icons.Trash />}>Eliminar</Button>
                    <ChevronDownIcon className={`w-5 h-5 text-gray-400 dark:text-gray-500 transition-transform cursor-pointer ${isOpen ? 'rotate-180' : ''}`} onClick={() => setIsOpen(!isOpen)} />
                </div>
            </div>
            {isOpen && (
                <div className="px-5 py-5 border-t border-gray-100 dark:border-white/5 bg-gray-50/30 dark:bg-black/20 space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                        <Input label="Título del Servicio" value={data.title} onChange={(v) => update('title', v)} />
                        <Select
                            label="Icono"
                            value={data.icon}
                            onChange={(v) => update('icon', v as Service['icon'])}
                            options={iconOptions}
                        />
                    </div>
                    <TextArea label="Descripción" value={data.description} onChange={(v) => update('description', v)} rows={3} />

                    {/* Editor de Características */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Características del Servicio</label>
                        <div className="space-y-2 mb-3">
                            {data.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/5 rounded-xl px-4 py-2">
                                    <span className="flex-1 text-[10.5px] text-gray-700 dark:text-gray-300">{feature}</span>
                                    <button onClick={() => removeFeature(idx)} className="text-red-400 dark:text-red-600 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                                        <Icons.Trash />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input
                                value={newFeature}
                                onChange={(e) => setNewFeature(e.target.value)}
                                placeholder="Nueva característica..."
                                onKeyDown={(e) => e.key === 'Enter' && addFeature()}
                                className="flex-1 px-4 py-2.5 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none placeholder:text-gray-400 dark:placeholder:text-gray-600"
                            />
                            <Button onClick={addFeature} icon={<Icons.Plus />}>Agregar</Button>
                        </div>
                    </div>

                    {/* Vista Previa */}
                    <div className="mt-4 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/5 rounded-xl">
                        <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-3">Vista Previa</p>
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shrink-0">
                                <IconComponent className="w-7 h-7" />
                            </div>
                            <div>
                                <h5 className="font-semibold text-gray-900 dark:text-white mb-1 text-[12px]">{data.title || 'Título del Servicio'}</h5>
                                <p className="text-[10.5px] text-gray-600 dark:text-gray-400 mb-2">{data.description || 'Descripción del servicio...'}</p>
                                {data.features.length > 0 && (
                                    <ul className="text-[9px] text-gray-500 dark:text-gray-400 space-y-1">
                                        {data.features.slice(0, 3).map((f, i) => (
                                            <li key={i} className="flex items-center gap-1">
                                                <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                                                {f}
                                            </li>
                                        ))}
                                        {data.features.length > 3 && <li className="text-gray-400 dark:text-gray-600">+{data.features.length - 3} más...</li>}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ════════════════════════════════════════════════════════════════════════════
// 📍 EDITOR DE SEDES
// ════════════════════════════════════════════════════════════════════════════
const LocationEditor: React.FC<{ location: Location; onUpdate: (l: Location) => void; onDelete: (id: string) => void }> = ({ location, onUpdate, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [data, setData] = useState(location);

    useEffect(() => { setData(location); }, [location]);

    const update = (field: keyof Location, value: any) => {
        const updated = { ...data, [field]: value };
        setData(updated);
        onUpdate(updated);
    };

    return (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
            <div className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-5 cursor-pointer flex-1 group" onClick={() => setIsOpen(!isOpen)}>
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-400 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                        <Icons.MapPin className="w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-[12px]">{data.name || 'Nueva Sede'}</h4>
                        <span className="text-[9px] px-2 py-0.5 bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-full font-medium">
                            {data.address ? 'Dirección asignada' : 'Sin dirección'}
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="danger" size="sm" onClick={() => onDelete(location.id)} icon={<Icons.Trash />}>Eliminar</Button>
                    <ChevronDownIcon className={`w-5 h-5 text-gray-400 dark:text-gray-500 transition-transform cursor-pointer ${isOpen ? 'rotate-180' : ''}`} onClick={() => setIsOpen(!isOpen)} />
                </div>
            </div>
            {isOpen && (
                <div className="px-5 py-5 border-t border-gray-100 dark:border-white/5 bg-gray-50/30 dark:bg-black/20 space-y-5">
                    <Input label="Nombre de la Sede" value={data.name} onChange={(v) => update('name', v)} />
                    <TextArea label="Dirección Completa" value={data.address} onChange={(v) => update('address', v)} rows={3} />
                    <Input label="URL de Google Maps (iframe src)" value={data.mapUrl || ''} onChange={(v) => update('mapUrl', v)} placeholder="Ej: https://www.google.com/maps/embed?pb=..." />
                    <Input label="URL de Imagen (Imgur / Otra)" value={data.imageUrl || ''} onChange={(v) => update('imageUrl', v)} placeholder="Ej: https://i.imgur.com/..." />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {data.mapUrl && (
                            <div className="mt-4 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/5 rounded-xl">
                                <p className="text-[9px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2 pt-2">Vista Previa del Mapa</p>
                                <div className="aspect-video rounded-xl overflow-hidden border border-gray-200 dark:border-white/10">
                                    <iframe
                                        src={data.mapUrl}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen={false}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>
                        )}
                        {data.imageUrl && (
                            <div className="mt-4 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/5 rounded-xl">
                                <p className="text-[9px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2 pt-2">Vista Previa de Imagen</p>
                                <div className="aspect-video rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 group relative">
                                    <img
                                        src={data.imageUrl}
                                        alt="Vista previa"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

// ════════════════════════════════════════════════════════════════════════════
// 🎛️ DASHBOARD PRINCIPAL
// ════════════════════════════════════════════════════════════════════════════
const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
    const { config, updateConfig } = useSiteConfig();

    const [formData, setFormData] = useState<SiteConfig>(config);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [darkMode, setDarkMode] = useState(() => localStorage.getItem('adminDarkMode') === 'true');

    useEffect(() => {
        const root = document.documentElement;
        console.log('[AdminDashboard] Dark Mode Effect:', darkMode); // DEBUG
        if (darkMode) {
            root.classList.add('dark');
            root.setAttribute('data-theme', 'dark');
            console.log('[AdminDashboard] CLASS ADDED: dark');
        } else {
            root.classList.remove('dark');
            root.setAttribute('data-theme', 'light');
            root.removeAttribute('data-theme'); // Limpiar si es light para mantenerlo limpio
            console.log('[AdminDashboard] CLASS REMOVED: dark');
        }
        localStorage.setItem('adminDarkMode', darkMode.toString());
    }, [darkMode]);

    // 👤 Obtener usuario actual
    const currentUserName = localStorage.getItem('adminUser');
    const isSuperAdmin = currentUserName === 'GERENCIADEFORMACION';
    const currentUser = isSuperAdmin
        ? { name: 'Super Admin', role: 'superadmin' as const, permissions: ['overview', 'content', 'courses', 'communal', 'services', 'users', 'settings', 'locations'] as AdminTab[] }
        : (formData.users || []).find(u => u.name === currentUserName);

    // Si no se encuentra usuario y no es superadmin, forzar logout (seguridad básica)
    useEffect(() => {
        if (!isSuperAdmin && !currentUser) {
            onLogout();
        }
    }, [currentUser, isSuperAdmin, onLogout]);

    const userPermissions = currentUser?.permissions || [];


    // 🗺️ Mapeo de rutas a pestañas
    const routeToTab: Record<string, AdminTab> = {
        '/admin': 'overview',
        '/admin/': 'overview',
        '/admin/contenidoweb': 'content',
        '/admin/cursos': 'courses',
        '/admin/asistenciacomunal': 'communal',
        '/admin/servicios': 'services',
        '/admin/sedes': 'locations',
        '/admin/usuarios': 'users',
        '/admin/configuracion': 'settings',
    };

    const tabToRoute: Record<AdminTab, string> = {
        overview: '/admin',
        content: '/admin/contenidoweb',
        courses: '/admin/cursos',
        communal: '/admin/asistenciacomunal',
        services: '/admin/servicios',
        locations: '/admin/sedes',
        users: '/admin/usuarios',
        settings: '/admin/configuracion',
    };

    const [activeTab, setActiveTab] = useState<AdminTab>(() => {
        const path = window.location.pathname;
        return routeToTab[path] || 'overview';
    });

    useEffect(() => {
        const handleRoute = () => {
            const path = window.location.pathname;
            if (routeToTab[path]) {
                setActiveTab(routeToTab[path]);
            }
        };
        window.addEventListener('popstate', handleRoute);
        return () => window.removeEventListener('popstate', handleRoute);
    }, []);

    const changeTab = (tab: AdminTab) => {
        setActiveTab(tab);
        window.history.pushState({}, '', tabToRoute[tab]);
    };

    useEffect(() => { setFormData(config); }, [config]);

    const handleChange = (section: keyof SiteConfig, field: string, value: any) => {
        setFormData(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }));
    };

    const handleNestedChange = (section: 'sectionHeaders', sub: string, field: string, value: string) => {
        setFormData(prev => ({
            ...prev, sectionHeaders: { ...prev.sectionHeaders, [sub]: { ...prev.sectionHeaders[sub as keyof typeof prev.sectionHeaders], [field]: value } }
        }));
    };

    const handleSave = () => {
        setSaveStatus('saving');
        updateConfig(formData);
        setTimeout(() => { setSaveStatus('saved'); setTimeout(() => setSaveStatus('idle'), 2000); }, 500);
    };

    const addCourse = () => {
        const newCourse: StudyPathCourse = {
            id: `course-${Date.now()}`,
            title: '',
            stage: 'Introducción',
            objective: '',
            imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
            category: '',
            isAvailable: true
        };
        setFormData(prev => ({ ...prev, courses: [...prev.courses, newCourse] }));
    };

    const addPost = () => {
        const newPost: CommunalPost = { id: `post-${Date.now()}`, title: '', description: '', type: 'image', url: '', date: new Date().toISOString().split('T')[0] };
        setFormData(prev => ({ ...prev, communalPosts: [newPost, ...prev.communalPosts] }));
    };

    const addService = () => {
        const newService: Service = {
            id: `servicio-${Date.now()}`,
            title: '',
            description: '',
            icon: 'server',
            features: []
        };
        setFormData(prev => ({ ...prev, services: [newService, ...prev.services] }));
    };

    const addLocation = () => {
        const newLocation: Location = {
            id: `sede-${Date.now()}`,
            name: '',
            address: '',
            mapUrl: null
        };
        setFormData(prev => ({ ...prev, locations: [newLocation, ...prev.locations] }));
    };

    const addUser = () => {
        const newUser: AdminUser = {
            id: `user-${Date.now()}`,
            name: '',
            email: '',
            password: '12345',
            role: 'editor',
            status: 'active',
            permissions: ['overview'],
            createdAt: new Date().toISOString()
        };
        setFormData(prev => ({ ...prev, users: [newUser, ...(prev.users || [])] }));
    };

    const navItems = ([
        { id: 'overview', label: 'Panel General', icon: <Icons.Dashboard /> },
        { id: 'content', label: 'Contenido Web', icon: <Icons.Content /> },
        { id: 'courses', label: 'Cursos', icon: <Icons.Course /> },
        { id: 'communal', label: 'Asistencia Comunal', icon: <Icons.Community /> },
        { id: 'services', label: 'Servicios', icon: <Icons.Services /> },
        { id: 'locations', label: 'Sedes', icon: <Icons.MapPin /> },
        { id: 'users', label: 'Usuarios', icon: <Icons.Users /> },
        { id: 'settings', label: 'Configuración', icon: <Icons.Settings /> },
    ] as const).filter(item => userPermissions.includes(item.id as AdminTab));

    return (
        <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
            {/* Sidebar */}
            <aside className={`${sidebarOpen ? 'w-72' : 'w-24'} bg-white dark:bg-gray-900 border-r border-gray-200/60 dark:border-white/10 flex flex-col transition-all duration-500 ease-in-out z-20 shadow-2xl shadow-gray-200/20 dark:shadow-none`}>
                <div className="h-20 flex items-center justify-center border-b border-gray-100 dark:border-white/5 flex-shrink-0">
                    {sidebarOpen ? (
                        <div className="flex items-center gap-3 animate-fade-in px-6 w-full">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                                <Icons.Dashboard />
                            </div>
                            <span className="font-black text-[15.5px] text-gray-900 dark:text-white tracking-tighter uppercase">Admin<span className="text-blue-600">Panel</span></span>
                        </div>
                    ) : (
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group hover:scale-110 transition-transform">
                            <Icons.Dashboard />
                        </div>
                    )}
                </div>
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => changeTab(item.id)}
                            className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all group relative ${activeTab === item.id
                                ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30'
                                : 'text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'}`}
                        >
                            <div className={`shrink-0 transition-transform duration-300 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                                {item.icon}
                            </div>
                            {sidebarOpen && <span className="text-[10.5px] tracking-wide transition-all duration-300 uppercase font-black">{item.label}</span>}
                            {activeTab === item.id && !sidebarOpen && (
                                <div className="absolute left-full ml-4 px-3 py-1.5 bg-gray-900 text-white text-[7.5px] font-black rounded-lg whitespace-nowrap z-50 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                                    {item.label}
                                </div>
                            )}
                        </button>
                    ))}
                </nav>
                <div className="p-4 border-t border-gray-100 dark:border-white/5 mt-auto">
                    <button
                        onClick={onLogout}
                        className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-black transition-all text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 group ${!sidebarOpen && 'justify-center'}`}
                    >
                        <Icons.Logout />
                        {sidebarOpen && <span className="text-[10.5px] uppercase tracking-wide">Cerrar Sesión</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden bg-gray-50 dark:bg-gray-950">
                <header className="h-20 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-white/5 flex items-center justify-between px-8 z-10">
                    <div className="flex items-center gap-6">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl text-gray-400 transition-colors">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <div>
                            <h1 className="text-[18px] font-black text-gray-900 dark:text-white tracking-tight uppercase">{navItems.find(n => n.id === activeTab)?.label}</h1>
                            <p className="text-[7.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-0.5">Gestión de Biblioteca Virtual</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => {
                                console.log('[AdminDashboard] Toggle clicked. Current state:', darkMode);
                                setDarkMode(prev => !prev);
                            }}
                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-white/5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all border border-gray-100 dark:border-white/10"
                            title={darkMode ? 'Modo Claro' : 'Modo Oscuro'}
                        >
                            {darkMode ? <Icons.Sun /> : <Icons.Moon />}
                        </button>
                        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-500 ${saveStatus === 'saved' ? 'border-emerald-100 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600' : 'border-blue-50 bg-blue-50/50 dark:bg-blue-500/10 text-blue-600'}`}>
                            <div className={`w-2 h-2 rounded-full ${saveStatus === 'saving' ? 'bg-blue-600 animate-ping' : saveStatus === 'saved' ? 'bg-emerald-600' : 'bg-blue-600'}`} />
                            <span className="text-[7.5px] font-black uppercase tracking-widest">
                                {saveStatus === 'saving' ? 'Sincronizando...' : saveStatus === 'saved' ? 'Cambios Guardados' : 'Sistema en Línea'}
                            </span>
                        </div>
                        <Button
                            onClick={handleSave}
                            disabled={saveStatus === 'saving'}
                            icon={saveStatus === 'saved' ? <Icons.Check /> : <Icons.Save />}
                            variant={saveStatus === 'saved' ? 'success' : 'primary'}
                            size="lg"
                            className="shadow-xl shadow-blue-500/20"
                        >
                            {saveStatus === 'saving' ? 'Guardando...' : saveStatus === 'saved' ? '¡Actualizado!' : 'Guardar Cambios'}
                        </Button>
                    </div>
                </header>



                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-200">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="space-y-8 animate-fade-in-up">
                            {/* Stats Grid */}
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {userPermissions.includes('courses') && <StatCard label="Cursos" value={formData.courses.length} icon={<Icons.Course />} color="from-blue-600 to-blue-400" />}
                                {userPermissions.includes('communal') && <StatCard label="Contenido" value={formData.communalPosts.length} icon={<Icons.Community />} color="from-indigo-600 to-indigo-400" />}
                                {userPermissions.includes('services') && <StatCard label="Servicios" value={formData.services?.length || 0} icon={<Icons.Services />} color="from-emerald-600 to-emerald-400" />}
                                {userPermissions.includes('users') && <StatCard label="Usuarios" value={formData.users?.length || 0} icon={<Icons.Users />} color="from-orange-600 to-orange-400" />}
                            </div>

                            <div className="grid lg:grid-cols-3 gap-8">
                                <Card title="Panel de Control" subtitle="Acceso rápido a las tareas de gestión" className="lg:col-span-2">
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {navItems.filter(i => i.id !== 'overview').map(item => (
                                            <button
                                                key={item.id}
                                                onClick={() => changeTab(item.id)}
                                                className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-blue-200 dark:hover:border-blue-500/30 hover:bg-blue-50/30 dark:hover:bg-blue-500/10 transition-all group"
                                            >
                                                <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-sm border border-gray-50 dark:border-white/5 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                                    {item.icon}
                                                </div>
                                                <span className="font-bold text-gray-700 dark:text-gray-300 text-[10.5px] group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors uppercase tracking-wider">{item.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </Card>

                                <Card title="Actividad Reciente" subtitle="Resumen de publicaciones">
                                    <div className="space-y-4">
                                        {formData.communalPosts.slice(0, 4).map(post => (
                                            <div key={post.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl transition-colors border border-transparent hover:border-gray-100 dark:hover:border-white/5">
                                                <div className="w-12 h-12 bg-gray-100 dark:bg-white/5 rounded-xl overflow-hidden shrink-0 border border-gray-200 dark:border-white/10">
                                                    {post.type === 'image' && post.url ? (
                                                        <img src={post.url} className="w-full h-full object-cover" alt="" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                                                            <Icons.Content />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-bold text-gray-900 dark:text-white truncate text-[10.5px]">{post.title || 'Sin título'}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className={`text-[7.5px] px-1.5 py-0.5 rounded-md font-bold uppercase ${post.type === 'video' ? 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400' : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'}`}>
                                                            {post.type}
                                                        </span>
                                                        <span className="text-[7.5px] text-gray-400 dark:text-gray-500 font-medium">{post.date}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <Button variant="ghost" className="w-full text-[9px]" onClick={() => changeTab('communal')}>Ver todas las publicaciones</Button>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    )}

                    {/* Content Tab */}
                    {activeTab === 'content' && (
                        <div className="grid lg:grid-cols-3 gap-8 animate-fade-in-up">
                            <div className="lg:col-span-2 space-y-8">
                                <Card title="Información Institucional" subtitle="Datos básicos de contacto de las sedes">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <Input label="Teléfono General" value={formData.contact.phone} onChange={(v) => handleChange('contact', 'phone', v)} />
                                        <Input label="Correo Electrónico" value={formData.contact.email} onChange={(v) => handleChange('contact', 'email', v)} />
                                        <Input label="WhatsApp Directo" value={formData.contact.whatsapp} onChange={(v) => handleChange('contact', 'whatsapp', v)} className="md:col-span-2" />
                                    </div>
                                </Card>
                                <Card title="Imagen Institucional" subtitle="Gestión de banners y portadas">
                                    <div className="space-y-6">
                                        <Input label="Portada Principal (URL Hero)" value={formData.hero.backgroundImage} onChange={(v) => handleChange('hero', 'backgroundImage', v)} />
                                        {formData.hero.backgroundImage && (
                                            <div className="mt-4 rounded-2xl overflow-hidden border border-gray-200 aspect-video bg-gray-100">
                                                <img src={formData.hero.backgroundImage} className="w-full h-full object-cover" alt="Vista previa hero" />
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            </div>
                            <div className="space-y-8">
                                <Card title="Redes Sociales" subtitle="Presencia digital">
                                    <div className="space-y-5">
                                        <Input label="Facebook" value={formData.socials.facebook} onChange={(v) => handleChange('socials', 'facebook', v)} />
                                        <Input label="Instagram" value={formData.socials.instagram} onChange={(v) => handleChange('socials', 'instagram', v)} />
                                        <Input label="YouTube" value={formData.socials.youtube} onChange={(v) => handleChange('socials', 'youtube', v)} />
                                        <Input label="TikTok" value={formData.socials.tiktok} onChange={(v) => handleChange('socials', 'tiktok', v)} />
                                    </div>
                                </Card>
                            </div>
                        </div>
                    )}

                    {/* Courses Tab */}
                    {activeTab === 'courses' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
                                <div>
                                    <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">Gestión de Cursos</h2>
                                    <p className="text-[7.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-1">Total: {formData.courses.length} cursos publicados</p>
                                </div>
                                <Button onClick={addCourse} icon={<Icons.Plus />} size="lg" className="shadow-lg shadow-blue-500/20">
                                    Nuevo Curso
                                </Button>
                            </div>

                            <div className="space-y-4">
                                {formData.courses.map(course => (
                                    <CourseEditor
                                        key={course.id}
                                        course={course}
                                        allCourses={formData.courses}
                                        onUpdate={(c) => setFormData(prev => ({ ...prev, courses: prev.courses.map(x => x.id === c.id ? c : x) }))}
                                        onDelete={(id) => setFormData(prev => ({ ...prev, courses: prev.courses.filter(x => x.id !== id) }))}
                                    />
                                ))}
                                {formData.courses.length === 0 && (
                                    <div className="flex flex-col items-center justify-center py-20 bg-white border-2 border-dashed border-gray-200 rounded-3xl text-gray-400">
                                        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
                                            <Icons.Course className="w-8 h-8" />
                                        </div>
                                        <p className="font-bold text-[10.5px] uppercase tracking-widest">No hay cursos registrados</p>
                                        <Button variant="ghost" onClick={addCourse} className="mt-4">Crear el primer curso</Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Communal Tab */}
                    {activeTab === 'communal' && (
                        <div className="space-y-6">
                            {/* Display Format Selector */}
                            <Card title="Formato de Visualización" subtitle="Cómo se muestran las publicaciones">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {[{ id: 'grid3', label: '3 Columnas' }, { id: 'grid2', label: '2 Columnas' }, { id: 'list', label: 'Lista' }, { id: 'featured', label: 'Destacados' }].map(opt => (
                                        <button key={opt.id} onClick={() => handleNestedChange('sectionHeaders', 'communal', 'displayFormat', opt.id)}
                                            className={`p-4 rounded-xl border-2 transition-all ${formData.sectionHeaders.communal?.displayFormat === opt.id
                                                ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                            <span className={`text-[10.5px] font-medium ${formData.sectionHeaders.communal?.displayFormat === opt.id ? 'text-blue-600' : 'text-gray-600'}`}>{opt.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </Card>

                            {/* Posts List */}
                            <div className="flex justify-between items-center">
                                <h2 className="text-sm font-semibold text-gray-900">Publicaciones ({formData.communalPosts.length})</h2>
                                <Button onClick={addPost} icon={<Icons.Plus />}>Nueva Publicación</Button>
                            </div>
                            <div className="space-y-4">
                                {formData.communalPosts.map(post => (
                                    <PostEditor key={post.id} post={post}
                                        onUpdate={(p) => setFormData(prev => ({ ...prev, communalPosts: prev.communalPosts.map(x => x.id === p.id ? p : x) }))}
                                        onDelete={(id) => { if (confirm('¿Eliminar?')) setFormData(prev => ({ ...prev, communalPosts: prev.communalPosts.filter(x => x.id !== id) })); }} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Services Tab */}
                    {activeTab === 'services' && (
                        <div className="space-y-6">
                            {/* Header de la sección */}
                            <Card title="Configuración de Sección" subtitle="Personaliza el encabezado de la sección de servicios">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input
                                        label="Título de la Sección"
                                        value={formData.sectionHeaders.services?.title || ''}
                                        onChange={(v) => handleNestedChange('sectionHeaders', 'services', 'title', v)}
                                    />
                                    <TextArea
                                        label="Subtítulo"
                                        value={formData.sectionHeaders.services?.subtitle || ''}
                                        onChange={(v) => handleNestedChange('sectionHeaders', 'services', 'subtitle', v)}
                                        rows={2}
                                    />
                                </div>
                            </Card>

                            {/* Lista de Servicios */}
                            <div className="flex justify-between items-center">
                                <h2 className="text-sm font-semibold text-gray-900">Servicios ({formData.services?.length || 0})</h2>
                                <Button onClick={addService} icon={<Icons.Plus />}>Nuevo Servicio</Button>
                            </div>
                            <div className="space-y-4">
                                {formData.services?.map(service => (
                                    <ServiceEditor
                                        key={service.id}
                                        service={service}
                                        onUpdate={(s) => setFormData(prev => ({ ...prev, services: prev.services.map(x => x.id === s.id ? s : x) }))}
                                        onDelete={(id) => { if (confirm('¿Eliminar este servicio?')) setFormData(prev => ({ ...prev, services: prev.services.filter(x => x.id !== id) })); }}
                                    />
                                ))}
                                {(!formData.services || formData.services.length === 0) && (
                                    <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                                        <Icons.Services />
                                        <p className="mt-4 text-gray-500 text-[10.5px]">No hay servicios configurados</p>
                                        <Button onClick={addService} className="mt-4" icon={<Icons.Plus />}>Agregar Primer Servicio</Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Locations Tab */}
                    {activeTab === 'locations' && (
                        <div className="space-y-6">
                            <Card title="Configuración de Sección" subtitle="Personaliza el encabezado de la sección de sedes">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input
                                        label="Título de la Sección"
                                        value={formData.sectionHeaders.locations?.title || ''}
                                        onChange={(v) => handleNestedChange('sectionHeaders', 'locations', 'title', v)}
                                    />
                                    <TextArea
                                        label="Subtítulo"
                                        value={formData.sectionHeaders.locations?.subtitle || ''}
                                        onChange={(v) => handleNestedChange('sectionHeaders', 'locations', 'subtitle', v)}
                                        rows={2}
                                    />
                                </div>
                            </Card>

                            <div className="flex justify-between items-center">
                                <h2 className="text-sm font-semibold text-gray-900">Sedes ({formData.locations?.length || 0})</h2>
                                <Button onClick={addLocation} icon={<Icons.Plus />}>Nueva Sede</Button>
                            </div>
                            <div className="space-y-4">
                                {formData.locations?.map(location => (
                                    <LocationEditor
                                        key={location.id}
                                        location={location}
                                        onUpdate={(l) => setFormData(prev => ({ ...prev, locations: prev.locations.map(x => x.id === l.id ? l : x) }))}
                                        onDelete={(id) => { if (confirm('¿Eliminar esta sede?')) setFormData(prev => ({ ...prev, locations: prev.locations.filter(x => x.id !== id) })); }}
                                    />
                                ))}
                                {(!formData.locations || formData.locations.length === 0) && (
                                    <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                                        <Icons.MapPin />
                                        <p className="mt-4 text-gray-500">No hay sedes configuradas</p>
                                        <Button onClick={addLocation} className="mt-4" icon={<Icons.Plus />}>Agregar Primera Sede</Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Multi-Tab Render logic continues... */}
                    {/* Services Tab ends here */}

                    {/* Users Tab */}
                    {activeTab === 'users' && (
                        <div className="space-y-8 animate-fade-in-up">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 px-2">
                                <div>
                                    <h2 className="text-[18px] font-black text-gray-900 tracking-tight">Administración de Usuarios</h2>
                                    <p className="text-[10.5px] text-gray-500 font-medium">Control de accesos y roles del sistema</p>
                                </div>
                                <Button onClick={addUser} icon={<Icons.Plus />} size="lg">Agregar Usuario</Button>
                            </div>

                            <Card className="overflow-hidden border-none shadow-xl shadow-gray-200/50">
                                <div className="overflow-x-auto -mx-6">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-gray-50/50">
                                                <th className="px-8 py-5 text-[7.5px] font-black text-gray-400 uppercase tracking-[0.2em]">Identidad</th>
                                                <th className="px-8 py-5 text-[7.5px] font-black text-gray-400 uppercase tracking-[0.2em]">Rol Asignado</th>
                                                <th className="px-8 py-5 text-[7.5px] font-black text-gray-400 uppercase tracking-[0.2em]">Permisos de Edición</th>
                                                <th className="px-8 py-5 text-[7.5px] font-black text-gray-400 uppercase tracking-[0.2em]">Estado</th>
                                                <th className="px-8 py-5 text-[7.5px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Mantenimiento</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {(formData.users || []).map(user => (
                                                <tr key={user.id} className="group hover:bg-blue-50/20 transition-all">
                                                    <td className="px-8 py-6">
                                                        <div className="flex items-center gap-5">
                                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 flex items-center justify-center font-black text-sm border border-blue-200 group-hover:scale-110 transition-transform">
                                                                {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                                                            </div>
                                                            <div className="flex flex-col gap-1 min-w-[200px]">
                                                                <input
                                                                    className="bg-transparent border-none p-0 font-bold text-gray-900 focus:ring-0 w-full text-xs placeholder:text-gray-300"
                                                                    value={user.name}
                                                                    onChange={(e) => setFormData(p => ({ ...p, users: p.users?.map(u => u.id === user.id ? { ...u, name: e.target.value } : u) }))}
                                                                    placeholder="Nombre del usuario..."
                                                                />
                                                                <input
                                                                    className="bg-transparent border-none p-0 text-[8.25px] text-blue-500 focus:ring-0 w-full font-bold placeholder:text-blue-300"
                                                                    type="text"
                                                                    value={user.password || ''}
                                                                    onChange={(e) => setFormData(p => ({ ...p, users: p.users?.map(u => u.id === user.id ? { ...u, password: e.target.value } : u) }))}
                                                                    placeholder="Establecer contraseña..."
                                                                />
                                                                <input
                                                                    className="bg-transparent border-none p-0 text-[10.5px] text-gray-400 focus:ring-0 w-full font-medium"
                                                                    value={user.email}
                                                                    onChange={(e) => setFormData(p => ({ ...p, users: p.users?.map(u => u.id === user.id ? { ...u, email: e.target.value } : u) }))}
                                                                    placeholder="Correo electrónico..."
                                                                />
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <div className="inline-block relative">
                                                            <select
                                                                className="appearance-none bg-gray-100 border-none text-[9px] font-bold text-gray-600 pl-4 pr-10 py-2.5 rounded-xl focus:ring-2 focus:ring-blue-500/20 cursor-pointer uppercase tracking-wider"
                                                                value={user.role}
                                                                onChange={(e) => setFormData(p => ({ ...p, users: p.users?.map(u => u.id === user.id ? { ...u, role: e.target.value as any } : u) }))}
                                                            >
                                                                <option value="admin">ADMINISTRADOR</option>
                                                                <option value="editor">EDITOR WEB</option>
                                                            </select>
                                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                                                <ChevronDownIcon className="w-4 h-4" />
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <div className="flex flex-wrap gap-1.5 max-w-[300px]">
                                                            {(['content', 'courses', 'communal', 'services', 'users', 'settings'] as AdminTab[]).map(tab => {
                                                                const isAllowed = user.permissions?.includes(tab);
                                                                const labels: Record<string, string> = {
                                                                    content: 'Web', courses: 'Cursos', communal: 'Comunal',
                                                                    services: 'Servicios', users: 'Usuarios', settings: 'Config'
                                                                };
                                                                return (
                                                                    <button
                                                                        key={tab}
                                                                        disabled={!isSuperAdmin}
                                                                        onClick={() => {
                                                                            const newPerms = isAllowed
                                                                                ? (user.permissions || []).filter(p => p !== tab)
                                                                                : [...(user.permissions || []), tab];
                                                                            setFormData(p => ({ ...p, users: p.users?.map(u => u.id === user.id ? { ...u, permissions: newPerms } : u) }));
                                                                        }}
                                                                        className={`px-2 py-1 rounded-md text-[6.75px] font-black uppercase tracking-tighter transition-all border ${isAllowed
                                                                            ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20'
                                                                            : 'bg-white border-gray-200 text-gray-400 hover:border-blue-200 hover:text-blue-400'
                                                                            } ${!isSuperAdmin ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                                    >
                                                                        {labels[tab]}
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <button
                                                            onClick={() => setFormData(p => ({ ...p, users: p.users?.map(u => u.id === user.id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u) }))}
                                                            className={`px-4 py-1.5 rounded-full text-[7.5px] font-black uppercase tracking-widest transition-all ${user.status === 'active'
                                                                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                                                : 'bg-red-100 text-red-700 hover:bg-red-200'
                                                                }`}
                                                        >
                                                            {user.status === 'active' ? '● Activo' : '○ Suspendido'}
                                                        </button>
                                                    </td>
                                                    <td className="px-8 py-6 text-right">
                                                        <button
                                                            onClick={() => { if (confirm('¿Eliminar usuario definitivamente?')) setFormData(p => ({ ...p, users: p.users?.filter(u => u.id !== user.id) })) }}
                                                            className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                                        >
                                                            <Icons.Trash />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    {(formData.users || []).length === 0 && (
                                        <div className="py-20 text-center flex flex-col items-center gap-4">
                                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                                                <Icons.Users />
                                            </div>
                                            <p className="text-gray-400 font-bold uppercase tracking-wider text-[10.5px]">No hay usuarios registrados en el sistema</p>
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className="space-y-8 animate-fade-in-up max-w-4xl mx-auto">
                            <div className="px-2">
                                <h2 className="text-[18px] font-black text-gray-900 tracking-tight">Estructura Global</h2>
                                <p className="text-[10.5px] text-gray-500 font-medium">Personaliza los encabezados de todas las secciones del sitio</p>
                            </div>

                            <div className="space-y-6">
                                {(['courses', 'about', 'locations', 'communal', 'services'] as const).map(section => (
                                    <Card
                                        key={section}
                                        title={section === 'courses' ? 'Sección de Cursos' : section === 'about' ? 'Sección Nosotros' : section === 'locations' ? 'Sección Sedes' : section === 'communal' ? 'Sección Comunal' : 'Sección Servicios'}
                                        subtitle={`Textos principales para la sección de ${section}`}
                                    >
                                        <div className="grid md:grid-cols-3 gap-8">
                                            <div className="md:col-span-1">
                                                <Input
                                                    label="Título Principal"
                                                    value={formData.sectionHeaders[section]?.title || ''}
                                                    onChange={(v) => handleNestedChange('sectionHeaders', section, 'title', v)}
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <TextArea
                                                    label="Subtítulo / Introducción"
                                                    value={formData.sectionHeaders[section]?.subtitle || ''}
                                                    onChange={(v) => handleNestedChange('sectionHeaders', section, 'subtitle', v)}
                                                    rows={2}
                                                />
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;