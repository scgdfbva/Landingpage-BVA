import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { useSiteConfig } from '../context/SiteConfigContext';
import { SiteConfig, StudyPathCourse, CommunalPost, CommunalDisplayFormat } from '../types';
import ChevronDownIcon from './icons/ChevronDownIcon';
import BookOpenIcon from './icons/BookOpenIcon';
import LinkIcon from './icons/LinkIcon';

interface AdminDashboardProps {
    onLogout: () => void;
}

type AdminTab = 'overview' | 'content' | 'courses' | 'communal' | 'settings';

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
};

// ════════════════════════════════════════════════════════════════════════════
// 📦 COMPONENTES DE UI REUTILIZABLES
// ════════════════════════════════════════════════════════════════════════════
const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; subtitle?: string; action?: React.ReactNode }> =
    ({ children, className = '', title, subtitle, action }) => (
        <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}>
            {(title || action) && (
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <div>
                        {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
                        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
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
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{label}</label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
            />
        </div>
    );

const TextArea: React.FC<{ label: string; value: string; onChange: (v: string) => void; rows?: number; className?: string }> =
    ({ label, value, onChange, rows = 4, className = '' }) => (
        <div className={className}>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{label}</label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                rows={rows}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none resize-none"
            />
        </div>
    );

const Select: React.FC<{ label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; className?: string }> =
    ({ label, value, onChange, options, className = '' }) => (
        <div className={className}>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{label}</label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
            >
                {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
        </div>
    );

const Button: React.FC<{ children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; size?: 'sm' | 'md' | 'lg'; className?: string; disabled?: boolean; icon?: React.ReactNode }> =
    ({ children, onClick, variant = 'primary', size = 'md', className = '', disabled, icon }) => {
        const variants = {
            primary: 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25',
            secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
            danger: 'bg-red-50 text-red-600 hover:bg-red-100',
            ghost: 'bg-transparent text-gray-600 hover:bg-gray-100',
        };
        const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3 text-base' };
        return (
            <button
                onClick={onClick}
                disabled={disabled}
                className={`inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
            >
                {icon}{children}
            </button>
        );
    };

const StatCard: React.FC<{ label: string; value: string | number; icon: React.ReactNode; color: string }> = ({ label, value, icon, color }) => (
    <div className={`bg-gradient-to-br ${color} rounded-2xl p-6 text-white`}>
        <div className="flex items-center justify-between">
            <div>
                <p className="text-white/80 text-sm font-medium">{label}</p>
                <p className="text-3xl font-bold mt-1">{value}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">{icon}</div>
        </div>
    </div>
);

// ════════════════════════════════════════════════════════════════════════════
// 📝 EDITOR DE CURSOS
// ════════════════════════════════════════════════════════════════════════════
const CourseEditor: React.FC<{ course: StudyPathCourse; allCourses: StudyPathCourse[]; onUpdate: (c: StudyPathCourse) => void }> =
    React.memo(({ course, allCourses, onUpdate }) => {
        const [isOpen, setIsOpen] = useState(false);
        const [data, setData] = useState(course);

        useEffect(() => { setData(course); }, [course]);

        const update = (field: keyof StudyPathCourse, value: any) => {
            const updated = { ...data, [field]: value };
            setData(updated);
            onUpdate(updated);
        };

        return (
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                <div className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-gray-50/50" onClick={() => setIsOpen(!isOpen)}>
                    <div className="flex items-center gap-4">
                        <img src={course.imageUrl} alt="" className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                            <h4 className="font-semibold text-gray-900">{course.title}</h4>
                            <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full font-medium">{course.stage}</span>
                        </div>
                    </div>
                    <ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>
                {isOpen && (
                    <div className="px-5 py-5 border-t border-gray-100 bg-gray-50/30 grid md:grid-cols-2 gap-5">
                        <Input label="Título" value={data.title} onChange={(v) => update('title', v)} />
                        <Input label="URL de Imagen" value={data.imageUrl} onChange={(v) => update('imageUrl', v)} />
                        <Select label="Etapa" value={data.stage} onChange={(v) => update('stage', v)}
                            options={[{ value: 'Tronco Común', label: 'Tronco Común' }, { value: 'Introducción', label: 'Introducción' }, { value: 'Intermedio', label: 'Intermedio' }, { value: 'Avanzado', label: 'Avanzado' }]} />
                        <Input label="Categoría" value={data.category || ''} onChange={(v) => update('category', v)} placeholder="Ej: Robótica" />
                        <TextArea label="Objetivo" value={data.objective} onChange={(v) => update('objective', v)} className="md:col-span-2" />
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

        // Extraer URL de HTML embebido
        if (url.includes('<blockquote') || url.includes('<iframe')) {
            const match = url.match(/href=["'](https?:\/\/[^"']+)["']/) || url.match(/src=["']([^"']+)["']/);
            if (match) url = match[1];
        }

        // Limpiar tracking params
        try {
            const u = new URL(url);
            ['utm_source', 'utm_campaign', 'igsh'].forEach(p => u.searchParams.delete(p));
            url = u.toString();
        } catch { }

        // Detectar plataforma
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
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
            <div className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => setIsOpen(!isOpen)}>
                    <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                        {data.type === 'image' && data.url ? <img src={data.url} className="w-full h-full object-cover" /> :
                            <span className="text-[10px] font-bold text-gray-400">{data.platform?.toUpperCase() || 'VIDEO'}</span>}
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-900">{data.title || 'Nuevo Post'}</h4>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${data.type === 'video' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                            {data.platform || data.type}
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="danger" size="sm" onClick={() => onDelete(post.id)} icon={<Icons.Trash />}>Eliminar</Button>
                    <ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform cursor-pointer ${isOpen ? 'rotate-180' : ''}`} onClick={() => setIsOpen(!isOpen)} />
                </div>
            </div>
            {isOpen && (
                <div className="px-5 py-5 border-t border-gray-100 bg-gray-50/30 grid md:grid-cols-2 gap-5">
                    <Input label="Título" value={data.title} onChange={(v) => update('title', v)} />
                    <Input label="Fecha" value={data.date} onChange={(v) => update('date', v)} type="date" />
                    <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">URL / Link</label>
                        <div className="relative">
                            <input value={data.url} onChange={(e) => update('url', e.target.value)} onBlur={parseUrl}
                                placeholder="Pega el link de YouTube, Instagram, TikTok o imagen..."
                                className="w-full px-4 py-2.5 pr-12 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none" />
                            {loading && <div className="absolute right-4 top-3"><div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div></div>}
                        </div>
                        {data.aspectRatio && <p className="text-xs text-gray-400 mt-1">✓ Detectado: {data.platform || data.type}</p>}
                    </div>
                    <TextArea label="Descripción" value={data.description} onChange={(v) => update('description', v)} className="md:col-span-2" rows={3} />
                    {data.url && (
                        <div className="md:col-span-2 bg-gray-900 rounded-xl overflow-hidden aspect-video">
                            {data.type === 'image' ? <img src={data.url} className="w-full h-full object-contain" /> :
                                <iframe src={data.url} className="w-full h-full" allow="accelerometer; autoplay; encrypted-media" allowFullScreen />}
                        </div>
                    )}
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
    const [activeTab, setActiveTab] = useState<AdminTab>('overview');
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [sidebarOpen, setSidebarOpen] = useState(true);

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

    const addPost = () => {
        const newPost: CommunalPost = { id: `post-${Date.now()}`, title: '', description: '', type: 'image', url: '', date: new Date().toISOString().split('T')[0] };
        setFormData(prev => ({ ...prev, communalPosts: [newPost, ...prev.communalPosts] }));
    };

    const navItems = [
        { id: 'overview', label: 'Panel General', icon: <Icons.Dashboard /> },
        { id: 'content', label: 'Contenido Web', icon: <Icons.Content /> },
        { id: 'courses', label: 'Cursos', icon: <Icons.Course /> },
        { id: 'communal', label: 'Asistencia Comunal', icon: <Icons.Community /> },
        { id: 'settings', label: 'Configuración', icon: <Icons.Settings /> },
    ] as const;

    return (
        <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Sidebar */}
            <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-100 flex flex-col transition-all duration-300`}>
                <div className="h-16 flex items-center justify-center border-b border-gray-100 px-4">
                    {sidebarOpen ? <Logo /> : <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">B</div>}
                </div>
                <nav className="flex-1 p-3 space-y-1">
                    {navItems.map(item => (
                        <button key={item.id} onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === item.id ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                            {item.icon}
                            {sidebarOpen && <span>{item.label}</span>}
                        </button>
                    ))}
                </nav>
                <div className="p-3 border-t border-gray-100">
                    <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-500 hover:bg-red-50 transition-all">
                        <Icons.Logout />{sidebarOpen && <span>Cerrar Sesión</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Top Bar */}
                <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <h1 className="text-xl font-bold text-gray-900">{navItems.find(n => n.id === activeTab)?.label}</h1>
                    </div>
                    <Button onClick={handleSave} disabled={saveStatus === 'saving'} icon={<Icons.Save />}>
                        {saveStatus === 'saving' ? 'Guardando...' : saveStatus === 'saved' ? '¡Guardado!' : 'Guardar Cambios'}
                    </Button>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <StatCard label="Cursos Activos" value={formData.courses.length} icon={<Icons.Course />} color="from-blue-500 to-blue-600" />
                                <StatCard label="Publicaciones" value={formData.communalPosts.length} icon={<Icons.Community />} color="from-purple-500 to-purple-600" />
                                <StatCard label="Videos" value={formData.communalPosts.filter(p => p.type === 'video').length} icon={<Icons.Content />} color="from-pink-500 to-pink-600" />
                                <StatCard label="Imágenes" value={formData.communalPosts.filter(p => p.type === 'image').length} icon={<Icons.Dashboard />} color="from-teal-500 to-teal-600" />
                            </div>
                            <div className="grid lg:grid-cols-2 gap-6">
                                <Card title="Accesos Rápidos" subtitle="Navega entre secciones">
                                    <div className="grid grid-cols-2 gap-3">
                                        {navItems.slice(1).map(item => (
                                            <button key={item.id} onClick={() => setActiveTab(item.id)}
                                                className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-left">
                                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">{item.icon}</div>
                                                <span className="font-medium text-gray-700">{item.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </Card>
                                <Card title="Últimas Publicaciones" subtitle="Asistencia Comunal">
                                    <div className="space-y-3">
                                        {formData.communalPosts.slice(0, 3).map(post => (
                                            <div key={post.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                                <div className="w-10 h-10 bg-gray-200 rounded-lg overflow-hidden">
                                                    {post.type === 'image' && post.url && <img src={post.url} className="w-full h-full object-cover" />}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-medium text-gray-900 truncate">{post.title || 'Sin título'}</p>
                                                    <p className="text-xs text-gray-500">{post.date}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </div>
                        </div>
                    )}

                    {/* Content Tab */}
                    {activeTab === 'content' && (
                        <div className="grid lg:grid-cols-2 gap-6">
                            <Card title="Información de Contacto" subtitle="Datos de la institución">
                                <div className="space-y-4">
                                    <Input label="Teléfono" value={formData.contact.phone} onChange={(v) => handleChange('contact', 'phone', v)} />
                                    <Input label="Email" value={formData.contact.email} onChange={(v) => handleChange('contact', 'email', v)} />
                                    <Input label="WhatsApp" value={formData.contact.whatsapp} onChange={(v) => handleChange('contact', 'whatsapp', v)} />
                                </div>
                            </Card>
                            <Card title="Redes Sociales" subtitle="Enlaces a perfiles">
                                <div className="space-y-4">
                                    <Input label="Facebook" value={formData.socials.facebook} onChange={(v) => handleChange('socials', 'facebook', v)} />
                                    <Input label="Instagram" value={formData.socials.instagram} onChange={(v) => handleChange('socials', 'instagram', v)} />
                                    <Input label="YouTube" value={formData.socials.youtube} onChange={(v) => handleChange('socials', 'youtube', v)} />
                                    <Input label="TikTok" value={formData.socials.tiktok} onChange={(v) => handleChange('socials', 'tiktok', v)} />
                                </div>
                            </Card>
                            <Card title="Sección Hero" subtitle="Portada principal" className="lg:col-span-2">
                                <Input label="URL de Imagen de Fondo" value={formData.hero.backgroundImage} onChange={(v) => handleChange('hero', 'backgroundImage', v)} />
                            </Card>
                        </div>
                    )}

                    {/* Courses Tab */}
                    {activeTab === 'courses' && (
                        <div className="space-y-4">
                            {formData.courses.map(course => (
                                <CourseEditor key={course.id} course={course} allCourses={formData.courses}
                                    onUpdate={(c) => setFormData(prev => ({ ...prev, courses: prev.courses.map(x => x.id === c.id ? c : x) }))} />
                            ))}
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
                                            <span className={`text-sm font-medium ${formData.sectionHeaders.communal?.displayFormat === opt.id ? 'text-blue-600' : 'text-gray-600'}`}>{opt.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </Card>

                            {/* Posts List */}
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-semibold text-gray-900">Publicaciones ({formData.communalPosts.length})</h2>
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

                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className="grid lg:grid-cols-2 gap-6">
                            <Card title="Títulos de Secciones" subtitle="Personaliza los encabezados">
                                <div className="space-y-6">
                                    {(['courses', 'about', 'locations', 'communal'] as const).map(section => (
                                        <div key={section} className="space-y-3 pb-4 border-b border-gray-100 last:border-0">
                                            <p className="text-xs font-bold text-gray-400 uppercase">{section === 'courses' ? 'Cursos' : section === 'about' ? 'Nosotros' : section === 'locations' ? 'Sedes' : 'Comunal'}</p>
                                            <Input label="Título" value={formData.sectionHeaders[section]?.title || ''} onChange={(v) => handleNestedChange('sectionHeaders', section, 'title', v)} />
                                            <TextArea label="Subtítulo" value={formData.sectionHeaders[section]?.subtitle || ''} onChange={(v) => handleNestedChange('sectionHeaders', section, 'subtitle', v)} rows={2} />
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </div>
                    )}
                </div>
            </main>

            <style>{`@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}`}</style>
        </div>
    );
};

export default AdminDashboard;