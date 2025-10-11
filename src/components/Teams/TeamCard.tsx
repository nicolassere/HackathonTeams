// src/components/Teams/TeamCard.tsx

import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Team } from './teamsData';
import { Users, Globe, Sparkles, Zap, Star, Diamond, Hexagon, Triangle, Building2, Github, Presentation} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

/* =========================================
   Helpers para banderas estilo X (Twemoji)
   ========================================= */

// Cache para URLs de banderas - Optimización
const flagUrlCache = new Map<string, string>();

// Normaliza países frecuentes
function normalizeCountry(raw?: string): string {
    if (!raw) return '';
    const s = raw.trim().toLowerCase();
    const map: Record<string, string> = {
        'costa rica': 'Costa Rica',
        'mexico': 'México',
        'méxico': 'México',
        'peru': 'Perú',
        'perú': 'Perú',
        'brasil': 'Brasil',
        'argentina': 'Argentina',
        'chile': 'Chile',
        'colombia': 'Colombia',
        'ecuador': 'Ecuador',
        'paraguay': 'Paraguay',
        'uruguay': 'Uruguay',
        'venezuela': 'Venezuela',
        'españa': 'España',
        'estados unidos': 'Estados Unidos',
        'usa': 'USA',
        'united states': 'USA'
    };
    return map[s] ?? raw.trim();
}

// Emoji → URL CDN Twemoji con cache
function emojiToTwemojiUrl(emoji: string, format: 'svg' | 'png' = 'svg'): string {
    const cacheKey = `${emoji}-${format}`;
    if (flagUrlCache.has(cacheKey)) {
        return flagUrlCache.get(cacheKey)!;
    }

    const codepoints = [...emoji].map(ch => ch.codePointAt(0)!.toString(16)).join('-');
    const base = 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets';
    const url = format === 'svg' ? `${base}/svg/${codepoints}.svg` : `${base}/72x72/${codepoints}.png`;
    
    flagUrlCache.set(cacheKey, url);
    return url;
}

// País → emoji de bandera
function getFlagEmoji(country?: string): string {
    const flags: Record<string, string> = {
        'Argentina': '🇦🇷',
        'Brasil': '🇧🇷',
        'Chile': '🇨🇱',
        'Colombia': '🇨🇴',
        'Costa Rica': '🇨🇷',
        'Ecuador': '🇪🇨',
        'México': '🇲🇽',
        'Paraguay': '🇵🇾',
        'Perú': '🇵🇪',
        'Uruguay': '🇺🇾',
        'Venezuela': '🇻🇪',
        'España': '🇪🇸',
        'USA': '🇺🇸',
        'Estados Unidos': '🇺🇸'
    };
    const c = normalizeCountry(country);
    return flags[c] || '🌎';
}

// Componente de imagen optimizada con lazy loading (para avatares de miembros)
const LazyImage: React.FC<{
    src: string;
    alt: string;
    className: string;
    fallbackSrc?: string;
    onLoad?: () => void;
    onError?: () => void;
}> = React.memo(({ src, alt, className, fallbackSrc = '../../../img/default-avatar.jpg', onLoad, onError }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [currentSrc, setCurrentSrc] = useState(src);

    const handleLoad = useCallback(() => {
        setIsLoading(false);
        onLoad?.();
    }, [onLoad]);

    const handleError = useCallback(() => {
        if (currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
            setHasError(false);
        } else {
            setHasError(true);
            setIsLoading(false);
        }
        onError?.();
    }, [currentSrc, fallbackSrc, onError]);

    return (
        <div className="relative">
            <img
                src={currentSrc}
                alt={alt}
                className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
                loading="lazy"
                onLoad={handleLoad}
                onError={handleError}
            />
            {isLoading && !hasError && (
                <div className={`absolute inset-0 ${className} bg-slate-200 animate-pulse rounded-inherit`}></div>
            )}
        </div>
    );
});

// Bandera rectangular estilo X (sin circulito)
const FlagX: React.FC<{ country?: string; className?: string }> = React.memo(({ 
    country, 
    className = 'h-3.5 w-5 rounded-[2px]' 
}) => {
    const c = normalizeCountry(country);
    if (!c) return null;
    
    const emoji = getFlagEmoji(c);
    const url = emojiToTwemojiUrl(emoji, 'svg');
    
    return (
        <span
            className={`overflow-hidden ${className}`}
            aria-label={`Bandera de ${c}`}
            title={c}
        >
            <img
                src={url}
                alt={`Bandera de ${c}`}
                loading="lazy"
                className="w-full h-full object-cover"
            />
        </span>
    );
});

interface TeamCardProps {
    team: Team;
}

const TeamCard: React.FC<TeamCardProps> = React.memo(({ team }) => {
    const { t, language } = useLanguage();
    const [logoSrc, setLogoSrc] = useState<string>('');

    // Memoizar la separación de miembros
    const { hackers, mentors } = useMemo(() => ({
        hackers: team.members.filter(m => m.role === 'hacker'),
        mentors: team.members.filter(m => m.role === 'mentor')
    }), [team.members]);

    // Intentar cargar el logo con diferentes extensiones
    useEffect(() => {
        const extensions = ['jpg', 'jpeg', 'png'];
        const basePath = `/quantum_hackaton/img/teams/team${team.number}/logoTeam${team.number}`;

        const tryLoadImage = async () => {
            for (const ext of extensions) {
                const path = `${basePath}.${ext}`;
                try {
                    const img = new Image();
                    await new Promise((resolve, reject) => {
                        img.onload = resolve;
                        img.onerror = reject;
                        img.src = path;
                    });
                    setLogoSrc(path);
                    return;
                } catch {
                    continue;
                }
            }
            // Si ninguna extensión funciona, usar un fallback
            setLogoSrc('');
        };

        tryLoadImage();
    }, [team.number]);

    // Iconos únicos para cada equipo - Memoizado
    const TeamIcon = useMemo(() => {
        const icons = [
            () => <Diamond className="w-20 h-20 text-[#075184] opacity-20" />,
            () => <Hexagon className="w-20 h-20 text-[#075184] opacity-20" />,
            () => <Star className="w-20 h-20 text-[#075184] opacity-20" />,
            () => <Zap className="w-20 h-20 text-[#075184] opacity-20" />,
            () => <Triangle className="w-20 h-20 text-[#075184] opacity-20" />,
            () => <Sparkles className="w-20 h-20 text-[#075184] opacity-20" />,
            () => <Users className="w-20 h-20 text-[#075184] opacity-20" />,
            () => <Globe className="w-20 h-20 text-[#075184] opacity-20" />
        ];
        return icons[(team.number - 1) % icons.length];
    }, [team.number]);

    // Colores acordes con el sitio - Memoizado
    const teamColors = useMemo(() => {
        const colors = [
            { bg: 'from-[#075184]/5 via-blue-50 to-indigo-50', accent: 'bg-[#075184]', border: 'border-[#075184]/20' },
            { bg: 'from-blue-50 via-indigo-50 to-purple-50', accent: 'bg-blue-500', border: 'border-blue-300' },
            { bg: 'from-green-50 via-emerald-50 to-teal-50', accent: 'bg-green-500', border: 'border-green-300' },
            { bg: 'from-orange-50 via-amber-50 to-yellow-50', accent: 'bg-orange-500', border: 'border-orange-300' },
            { bg: 'from-cyan-50 via-sky-50 to-blue-50', accent: 'bg-cyan-500', border: 'border-cyan-300' },
            { bg: 'from-rose-50 via-pink-50 to-fuchsia-50', accent: 'bg-rose-500', border: 'border-rose-300' },
            { bg: 'from-teal-50 via-cyan-50 to-sky-50', accent: 'bg-teal-500', border: 'border-teal-300' },
            { bg: 'from-violet-50 via-purple-50 to-indigo-50', accent: 'bg-violet-500', border: 'border-violet-300' }
        ];
        return colors[(team.number - 1) % colors.length];
    }, [team.number]);

    return (
        <div id={`team-${team.number}`} className="scroll-mt-24">
            {/* Header del equipo */}
            <div className="mb-8">
                <div className="flex items-center gap-6">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg will-change-transform border-2 border-slate-100 ${logoSrc ? 'bg-white' : teamColors.accent}`}>
                        {logoSrc ? (
                            <img
                                src={logoSrc}
                                alt={`Logo ${team.name}`}
                                className="max-w-full max-h-full object-contain"
                                loading="eager"
                                style={{ padding: '8px' }}
                            />
                        ) : (
                            <span className="text-3xl font-light text-white">
                                {String(team.number).padStart(2, '0')}
                            </span>
                        )}
                    </div>
                    <div className="flex-1">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                            {team.name}
                        </h2>
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                {/* Foto del equipo - Ancho completo y grande */}
                {team.teamPhoto ? (
                    <div className="w-full h-[650px] rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-200 relative">
                        <div className="relative group w-full h-full">
                            <img
                                key={team.teamPhoto}
                                src={team.teamPhoto}
                                alt={t('teams.teamPhoto', { name: team.name })}
                                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                loading="eager"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-bold text-2xl mb-2">{team.name}</p>
                                        <div className="flex gap-6 text-base text-white/90">
                                            <span className="flex items-center gap-2">
                                                <Users className="w-4 h-4" />
                                                {hackers.length} {t('teams.hackers')}
                                            </span>
                                            <span>•</span>
                                            <span className="flex items-center gap-2">
                                                <Star className="w-4 h-4" />
                                                {mentors.length} {mentors.length === 1 ? t('teams.mentor') : t('teams.mentors')}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className={`w-full h-96 rounded-3xl bg-gradient-to-br ${teamColors.bg} flex flex-col items-center justify-center relative overflow-hidden border-2 ${teamColors.border} shadow-lg`}>
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: 'radial-gradient(circle, #475569 1px, transparent 1px)',
                                backgroundSize: '24px 24px'
                            }}
                        />
                        <div className="relative z-10 text-center">
                            <TeamIcon />
                            <p className="text-4xl font-bold text-slate-700 mt-6">Team {team.number}</p>
                            <div className="mt-4 space-y-2">
                                <p className="text-xl font-medium text-slate-600">{hackers.length} {t('teams.hackers')}</p>
                                <p className="text-xl font-medium text-slate-600">
                                    {mentors.length} {mentors.length === 1 ? t('teams.mentor') : t('teams.mentors')}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Descripción del proyecto */}
                {team.description && team.description[language] && (
                    <div className="bg-gradient-to-r from-[#075184]/5 via-blue-50/50 to-indigo-50/30 rounded-2xl p-6 border-2 border-[#075184]/10">
                        <h4 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-[#075184]" />
                            {t('teams.project.title')}
                        </h4>
                        <p className="text-base text-slate-700 leading-relaxed">
                            {team.description[language]}
                        </p>
                    </div>
                )}

                {/* Miembros del equipo */}
                <div className="space-y-10">
                    {/* Hackers */}
                    {hackers.length > 0 && (
                        <TeamMembersSection
                            members={hackers}
                            title={t('teams.hackers')}
                            count={hackers.length}
                            accentColor="bg-[#075184]/10"
                            role="hacker"
                        />
                    )}

                    {/* Mentores */}
                    {mentors.length > 0 && (
                        <TeamMembersSection
                            members={mentors}
                            title={mentors.length === 1 ? t('teams.mentor') : t('teams.mentors')}
                            count={mentors.length}
                            accentColor="bg-green-500/10"
                            role="mentor"
                        />
                    )}

                    {/* Tags del proyecto */}
                    {team.tags && team.tags.length > 0 && (
                        <div className="pt-6 border-t-2 border-slate-100">
                            <h4 className="text-lg font-bold text-slate-700 mb-4">{t('teams.projectTags')}</h4>
                            <div className="flex flex-wrap gap-3">
                                {team.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-gradient-to-r from-[#075184]/10 to-blue-100/50 text-[#075184] rounded-full text-sm font-semibold border-2 border-[#075184]/20 hover:border-[#075184]/40 transition-all duration-200 hover:scale-105 will-change-transform"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Enlaces de GitHub y Presentación - Al final */}
                {(team.github || team.presentation) && (
                    <div className="grid md:grid-cols-2 gap-4 pt-6 border-t-2 border-slate-100">
                        {team.github && (
                            <a
                                href={team.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-5 bg-gradient-to-r from-slate-50 to-slate-100 hover:from-[#075184]/10 hover:to-blue-50 rounded-2xl transition-all duration-300 group border-2 border-slate-200 hover:border-[#075184]/40 hover:shadow-lg"
                            >
                                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                                    <Github className="w-6 h-6 text-slate-600 group-hover:text-[#075184] transition-colors" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-slate-800 group-hover:text-[#075184] transition-colors">
                                        {t('teams.project.github')}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">{t('teams.project.viewGithub')}</p>
                                </div>
                                <span className="text-slate-400 group-hover:text-[#075184] transition-colors text-xl">→</span>
                            </a>
                        )}
                        {team.presentation && (
                            <a
                                href={team.presentation}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-5 bg-gradient-to-r from-slate-50 to-slate-100 hover:from-[#075184]/10 hover:to-blue-50 rounded-2xl transition-all duration-300 group border-2 border-slate-200 hover:border-[#075184]/40 hover:shadow-lg"
                            >
                                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                                    <Presentation className="w-6 h-6 text-slate-600 group-hover:text-[#075184] transition-colors" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-slate-800 group-hover:text-[#075184] transition-colors">
                                        {t('teams.project.presentation')}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">{t('teams.project.viewPresentation')}</p>
                                </div>
                                <span className="text-slate-400 group-hover:text-[#075184] transition-colors text-xl">→</span>
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
});

// Componente optimizado para stats
const StatItem: React.FC<{ value: number; label: string; color: string }> = React.memo(({ value, label, color }) => (
    <div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
            <p className="text-sm text-slate-600 mt-1">{label}</p>
        </div>
    </div>
));

// Componente optimizado para secciones de miembros
const TeamMembersSection: React.FC<{
    members: any[];
    title: string;
    count: number;
    accentColor: string;
    role: 'hacker' | 'mentor';
}> = React.memo(({ members, title, count, accentColor, role }) => {
    return (
        <div>
            <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
                <h4 className={`text-lg font-bold text-slate-700 uppercase tracking-wider px-4 py-2 ${accentColor} rounded-full`}>
                    {title} ({count})
                </h4>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
            </div>

            <div className={`grid ${role === 'mentor' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'} gap-6`}>
                {members.map(member => (
                    <MemberCard key={member.id} member={member} role={role} />
                ))}
            </div>
        </div>
    );
});

const MemberCard: React.FC<{ member: any; role: 'hacker' | 'mentor' }> = React.memo(({ member, role }) => {
    const normCountry = normalizeCountry(member.country);
    const university = member.university ?? member.University ?? member.Univesity;

    if (role === 'mentor') {
        return (
            <div className="group bg-gradient-to-r from-slate-50 via-white to-slate-50 border-2 border-slate-200 hover:border-green-300 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 will-change-transform">
                <div className="flex items-center gap-5">
                    <div className="relative flex-shrink-0">
                        <LazyImage
                            src={member.image}
                            alt={member.name}
                            className="w-24 h-24 rounded-full object-cover ring-3 ring-slate-300 group-hover:ring-green-400 transition-all duration-300"
                        />
                        {/* Badge de mentor */}
                        <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                            <Star className="w-4 h-4 text-white fill-white" />
                        </div>
                    </div>

                    <div className="flex-1 min-w-0">
                        <p className="text-lg font-bold text-slate-900 mb-2">{member.name}</p>

                        {normCountry && (
                            <p className="text-sm text-slate-600 flex items-center gap-2 mb-1">
                                <FlagX country={normCountry} className="h-4 w-6 rounded-[2px]" />
                                {normCountry}
                            </p>
                        )}

                        {university && (
                            <p className="text-sm text-slate-600 flex items-center gap-2 mb-1">
                                <Building2 className="w-4 h-4" />
                                <span className="truncate">{university}</span>
                            </p>
                        )}

                        {member.specialization && (
                            <p className="text-sm text-slate-500 italic">{member.specialization}</p>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    // Componente para hackers
    return (
        <div className="group bg-white border-2 border-slate-100 hover:border-[#075184]/30 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 hover:scale-105 will-change-transform">
            <div className="flex flex-col items-center text-center space-y-3">
                <div className="relative">
                    <LazyImage
                        src={member.image}
                        alt={member.name}
                        className="w-20 h-20 rounded-full object-cover ring-3 ring-slate-100 group-hover:ring-[#075184]/30 transition-all duration-300"
                    />
                    {/* Bandera en esquina inferior derecha */}
                    {normCountry && (
                        <span
                            className="absolute -bottom-1 -right-1 h-4 w-6 rounded-[3px] overflow-hidden shadow-lg border-2 border-white"
                            aria-label={`Bandera de ${normCountry}`}
                            title={normCountry}
                        >
                            <img
                                src={emojiToTwemojiUrl(getFlagEmoji(normCountry), 'svg')}
                                alt={`Bandera de ${normCountry}`}
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />
                        </span>
                    )}
                </div>

                <div className="space-y-1 w-full">
                    <p className="text-sm font-bold text-slate-900 leading-tight line-clamp-2">
                        {member.name}
                    </p>

                    {university && (
                        <p className="text-xs text-slate-500 leading-tight line-clamp-2" title={university}>
                            {university}
                        </p>
                    )}

                    {member.specialization && (
                        <p className="text-xs text-slate-400 italic line-clamp-1">
                            {member.specialization}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
});

TeamCard.displayName = 'TeamCard';

export default TeamCard;