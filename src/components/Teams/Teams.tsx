// src/components/Teams/Teams.tsx

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { teamsData } from './teamsData';
import { Users, ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import './teams.css';

// Lazy loading del TeamCard sin fotos para optimizar la carga inicial
const TeamCardNoPhotos = React.lazy(() => import('./TeamCard'));

// Hook personalizado para precargar imágenes (solo avatares de miembros)
const useImagePreloader = (currentIndex: number, teams: typeof teamsData) => {
    useEffect(() => {
        // Solo precargar imágenes de miembros del equipo actual
        teams[currentIndex]?.members.forEach(member => {
            if (member.image) {
                const img = new Image();
                img.src = member.image;
            }
        });
    }, [currentIndex, teams]);
};

// Hook para manejar la lógica del slider
const useTeamSlider = (totalTeams: number) => {
    const [currentTeam, setCurrentTeam] = useState<number>(0);
    const [isAnimating, setIsAnimating] = useState<boolean>(false);
    const [isPaused, setIsPaused] = useState<boolean>(false);

    // Funciones de navegación optimizadas con useCallback
    const nextTeam = useCallback(() => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentTeam((prev) => (prev + 1) % totalTeams);
        setTimeout(() => setIsAnimating(false), 500);
    }, [isAnimating, totalTeams]);

    const prevTeam = useCallback(() => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentTeam((prev) => (prev - 1 + totalTeams) % totalTeams);
        setTimeout(() => setIsAnimating(false), 500);
    }, [isAnimating, totalTeams]);

    const goToTeam = useCallback((index: number) => {
        if (isAnimating || index === currentTeam) return;
        setIsAnimating(true);
        setCurrentTeam(index);
        setTimeout(() => setIsAnimating(false), 500);
    }, [isAnimating, currentTeam]);

    const pauseSlider = useCallback(() => setIsPaused(true), []);
    const resumeSlider = useCallback(() => setIsPaused(false), []);

    // Auto-advance optimizado
    useEffect(() => {
        if (isPaused || isAnimating) return;
        
        const interval = setInterval(() => {
            nextTeam();
        }, 8000);

        return () => clearInterval(interval);
    }, [currentTeam, isAnimating, isPaused, nextTeam]);

    return {
        currentTeam,
        isAnimating,
        nextTeam,
        prevTeam,
        goToTeam,
        pauseSlider,
        resumeSlider
    };
};

const Teams: React.FC = React.memo(() => {
    const { t } = useLanguage();
    
    // Usar hooks personalizados
    const {
        currentTeam,
        isAnimating,
        nextTeam,
        prevTeam,
        goToTeam,
        pauseSlider,
        resumeSlider
    } = useTeamSlider(teamsData.length);

    // Precargar imágenes de miembros
    useImagePreloader(currentTeam, teamsData);

    // Calcular estadísticas con useMemo para evitar recálculos
    const stats = useMemo(() => {
        const totalHackers = teamsData.reduce((acc, team) => 
            acc + team.members.filter(m => m.role === 'hacker').length, 0);
        const totalMentors = teamsData.reduce((acc, team) => 
            acc + team.members.filter(m => m.role === 'mentor').length, 0);
        const totalCountries = new Set(teamsData.flatMap(team =>
            team.members.filter(m => m.country).map(m => m.country)
        )).size;

        return { totalHackers, totalMentors, totalCountries };
    }, []);

    // Handlers optimizados con useCallback
    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            prevTeam();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            nextTeam();
        } else if (event.key >= '1' && event.key <= '8') {
            event.preventDefault();
            const teamIndex = parseInt(event.key) - 1;
            if (teamIndex < teamsData.length) {
                goToTeam(teamIndex);
            }
        }
    }, [prevTeam, nextTeam, goToTeam]);

    // Agregar event listeners para teclado
    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    // Equipo actual memoizado
    const currentTeamData = useMemo(() => teamsData[currentTeam], [currentTeam]);

    return (
        <section 
            id="teams" 
            className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden scroll-mt-20"
            onMouseEnter={pauseSlider}
            onMouseLeave={resumeSlider}
        >
            {/* Elementos decorativos de fondo - Optimizados con will-change */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#075184]/10 to-blue-400/5 rounded-full blur-3xl animate-pulse will-change-transform"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-indigo-400/10 to-purple-400/5 rounded-full blur-3xl animate-pulse delay-1000 will-change-transform"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-50/30 to-indigo-50/30 rounded-full blur-3xl"></div>
            </div>

            {/* Header de sección */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center mb-6">
                        <div className="h-px bg-gradient-to-r from-transparent via-[#075184] to-transparent w-24"></div>
                        <div className="mx-4 w-3 h-3 bg-[#075184] rounded-full"></div>
                        <div className="h-px bg-gradient-to-r from-transparent via-[#075184] to-transparent w-24"></div>
                    </div>
                    
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#075184] via-blue-600 to-indigo-600 mb-6 tracking-tight leading-tight">
                        {t('teams.title')}
                    </h1>
                    
                    <div className="w-32 h-1.5 bg-gradient-to-r from-[#075184] to-blue-600 mx-auto mb-8 rounded-full shadow-lg"></div>
                    
                    <p className="text-lg sm:text-xl text-slate-700 max-w-4xl mx-auto leading-relaxed font-light">
                        {t('teams.subtitle')}
                    </p>
                </div>
            </div>

            {/* Slider Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="relative">
                    
                    {/* Team Card Container */}
                    <div className="relative overflow-hidden">
                        <div 
                            className={`transition-all duration-500 ease-in-out will-change-transform ${
                                isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
                            }`}
                        >
                            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/30 p-8 lg:p-12">
                                <React.Suspense fallback={<TeamCardSkeleton />}>
                                    <TeamCardNoPhotos team={currentTeamData} />
                                </React.Suspense>
                            </div>
                        </div>
                    </div>
                    {/* Navegación */}
                    <div className="flex justify-between items-center mb-8">
                        <button
                            onClick={prevTeam}
                            disabled={isAnimating}
                            className="group flex items-center justify-center w-14 h-14 bg-white/90 backdrop-blur-sm hover:bg-white border-2 border-[#075184]/20 hover:border-[#075184] rounded-2xl text-[#075184] transition-all duration-300 hover:scale-110 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed will-change-transform"
                            aria-label={t('teams.prevTeam')}
                        >
                            <ChevronLeft className="w-6 h-6 transition-transform duration-300 group-hover:-translate-x-0.5" />
                        </button>

                        {/* Indicadores de puntos optimizados */}
                        <div className="flex space-x-3">
                            {teamsData.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToTeam(index)}
                                    disabled={isAnimating}
                                    className={`w-4 h-4 rounded-full transition-all duration-300 will-change-transform ${
                                        currentTeam === index
                                            ? 'bg-[#075184] scale-125 shadow-lg'
                                            : 'bg-slate-300 hover:bg-slate-400 hover:scale-110'
                                    }`}
                                    aria-label={t('teams.goToTeam', { number: index + 1 })}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextTeam}
                            disabled={isAnimating}
                            className="group flex items-center justify-center w-14 h-14 bg-white/90 backdrop-blur-sm hover:bg-white border-2 border-[#075184]/20 hover:border-[#075184] rounded-2xl text-[#075184] transition-all duration-300 hover:scale-110 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed will-change-transform"
                            aria-label={t('teams.nextTeam')}
                        >
                            <ChevronRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </button>
                    </div>


                    {/* Contador de equipos */}
                    <div className="text-center mt-8">
                        <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl border border-[#075184]/20 shadow-lg">
                            <Flag className="w-5 h-5 text-[#075184]" />
                            <span className="text-lg font-bold text-[#075184]">
                                {t('teams.teamCounter', { current: currentTeam + 1, total: teamsData.length })}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Estadísticas finales - Optimizadas */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 relative z-10">
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/30 p-8">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">
                            {t('teams.stats.title')}
                        </h3>
                        <div className="w-20 h-1 bg-gradient-to-r from-[#075184] to-blue-600 mx-auto rounded-full"></div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <StatCard
                            value={teamsData.length}
                            label={t('teams.stats.teams')}
                            color="from-[#075184]/10 to-blue-100/50"
                            textColor="text-[#075184]"
                        />
                        <StatCard
                            value={stats.totalHackers}
                            label={t('teams.stats.hackers')}
                            color="from-green-500/10 to-green-100/50"
                            textColor="text-green-600"
                        />
                        <StatCard
                            value={stats.totalMentors}
                            label={t('teams.stats.mentors')}
                            color="from-purple-500/10 to-purple-100/50"
                            textColor="text-purple-600"
                        />
                        <StatCard
                            value={`${stats.totalCountries}+`}
                            label={t('teams.stats.countries')}
                            color="from-orange-500/10 to-orange-100/50"
                            textColor="text-orange-600"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
});

// Componente de estadística optimizado
const StatCard: React.FC<{
    value: string | number;
    label: string;
    color: string;
    textColor: string;
}> = React.memo(({ value, label, color, textColor }) => (
    <div className="group">
        <div className={`bg-gradient-to-br ${color} rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:scale-105 will-change-transform`}>
            <p className={`text-3xl lg:text-4xl font-bold ${textColor} mb-2`}>
                {value}
            </p>
            <p className="text-sm lg:text-base text-slate-600 font-medium">
                {label}
            </p>
        </div>
    </div>
));

// Skeleton loader para TeamCard sin fotos
const TeamCardSkeleton: React.FC = () => (
    <div className="animate-pulse">
        <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
                {/* Diseño de placeholder para el área sin foto */}
                <div className="h-80 bg-slate-200 rounded-2xl mb-6 flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-slate-300 rounded-full mb-4"></div>
                    <div className="h-6 bg-slate-300 rounded-lg w-24 mb-2"></div>
                    <div className="h-4 bg-slate-300 rounded-lg w-32 mb-1"></div>
                    <div className="h-4 bg-slate-300 rounded-lg w-28"></div>
                </div>
                <div className="h-32 bg-slate-200 rounded-2xl"></div>
            </div>
            <div className="lg:col-span-8 space-y-8">
                <div className="h-6 bg-slate-200 rounded-lg w-48"></div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="h-32 bg-slate-200 rounded-2xl"></div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

Teams.displayName = 'Teams';

export default Teams;