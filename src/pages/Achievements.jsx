import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Award, Search, Filter, Medal } from 'lucide-react';
import NeuralNoise from '../components/NeuralNoise';

const normalizeName = (value) =>
    value.toLowerCase().replace(/[^a-z0-9]/g, '');

const studentPhotoMap = {
    [normalizeName('R Indirajith')]: '/Students%20Profile/R.%20Indirajith.jpg',
    [normalizeName('K P Tharrun Durai')]: '/Students%20Profile/K.P.%20Tharrun%20Durai.jpg',
    [normalizeName('A T Vishvanth')]: '/Students%20Profile/A.T.Vishvanth.jpg',
    [normalizeName('B Aradhana')]: '/Students%20Profile/B.Aradhana.jpg',
    [normalizeName('R Devendran')]: '/Students%20Profile/R.%20Devendran.jpg',
    [normalizeName('S Sri Dharshini')]: '/Students%20Profile/S.Sri%20Dharshini.jpg',
    [normalizeName('S Abirakshaya')]: '/Students%20Profile/S.%20Abirakashaya.jpg',
    [normalizeName('V Vivitha')]: '/Students%20Profile/Vivitha.jpg',
    [normalizeName('B Dharnesh')]: '/Students%20Profile/B.Dharnesh.jpg',
};

const getStudentPhoto = (name) => studentPhotoMap[normalizeName(name)] || null;

const StudentPhoto = ({ name, photo }) => {
    const [imageError, setImageError] = useState(false);
    const initials = name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    if (imageError || !photo) {
        return (
            <div className="w-11 h-11 rounded-full bg-accent-gold/15 text-accent-gold flex items-center justify-center font-bold text-xs border border-accent-gold/30 shadow-inner">
                {initials}
            </div>
        );
    }

    return (
        <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white/15 shadow-[0_0_12px_rgba(0,0,0,0.6)] group-hover:border-accent-gold/50 transition-colors">
            <img
                src={photo}
                alt={name}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
            />
        </div>
    );
};

const ResultBadge = ({ result }) => {
    const lower = (result || '').toLowerCase();
    
    if (lower.includes('1st')) {
        return (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-yellow-500/40 text-yellow-300 text-xs sm:text-sm font-bold shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                <span className="text-base">🥇</span>
                <span>{result}</span>
            </span>
        );
    }
    
    if (lower.includes('2nd')) {
        return (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-slate-400/20 to-slate-200/10 border border-slate-300/40 text-slate-200 text-xs sm:text-sm font-bold shadow-[0_0_15px_rgba(203,213,225,0.15)]">
                <span className="text-base">🥈</span>
                <span>{result}</span>
            </span>
        );
    }

    return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-700/20 to-amber-600/10 border border-amber-600/40 text-amber-300 text-xs sm:text-sm font-bold shadow-[0_0_15px_rgba(217,119,6,0.15)]">
            <span className="text-base">🥉</span>
            <span>{result}</span>
        </span>
    );
};

const achievementSections = [
    {
        title: "School Education Department (RDS & BDS)",
        subtitle: "Sports & Games Achievements",
        groups: [
            {
                year: "2026 - 2027",
                items: [
                    { name: "R Indirajith", category: "Under 14", result: "1st Place" },
                    { name: "S Abirakshaya", category: "Under 14", result: "2nd Place" },
                    { name: "S Sri Dharshini", category: "Under 19", result: "2nd Place" },
                    { name: "R Devendran", category: "Under 17", result: "1st Place" },
                    { name: "B Aradhana", category: "Under 14", result: "2nd Place (Zonal)" },
                    { name: "V Vivitha", category: "Under 19", result: "3rd Place (Zonal)" },
                    { name: "S R Mithrasri", category: "Under 14", result: "3rd Place (Zonal)" },

                ]
            },
            {
                year: "2025 - 2026",
                items: [
                    { name: "S Abirakshaya", category: "Under 14", result: "2nd Place" },
                    { name: "R Devendran", category: "Under 17", result: "2nd Place" },
                    { name: "S Sri Dharshini", category: "Under 19", result: "2nd Place (Zonal)" },
                    { name: "V Vivitha", category: "Under 19", result: "3rd Place (Zonal)" },
                    { name: "B Aradhana", category: "Under 14", result: "3rd Place (Zonal)" },
                ]
            },
            {
                year: "2024 - 2025",
                items: [
                    { name: "S Sri Dharshini", category: "Under 19", result: "3rd Place" },
                    { name: "V Vivitha", category: "Under 17", result: "3rd Place" },
                ]
            },
            {
                year: "2023 - 2024",
                items: [
                    { name: "K P Tharrun Durai", category: "Under 17", result: "3rd Place" },
                    { name: "R Devendran", category: "Under 14", result: "3rd Place" },
                    { name: "S Sri Dharshini", category: "Under 17", result: "3rd Place" },
                ]
            }
        ]
    },
    {
        title: "Salem Sahodaya Sports & Games Championship",
        subtitle: "District Level Competitions",
        groups: [
            {
                year: "2026 - 2027",
                items: [
                    { name: "B Dharnesh", category: "Under 17", result: "1st Place" },
                    { name: "A T Vishvanth", category: "Under 17", result: "1st Place" }
                ]
            },
            {
                year: "2025 - 2026",
                items: [
                    { name: "B Dharnesh", category: "Under 17", result: "1st Place" }
                ]
            },
            {
                year: "2024 - 2025",
                items: [
                    { name: "B Dharnesh", category: "Under 14", result: "1st Place" },
                    { name: "A T Vishvanth", category: "Under 14", result: "3rd Place" }
                ]
            },
            {
                year: "2023 - 2024",
                items: [
                    { name: "B Dharnesh", category: "Under 14", result: "2nd Place" }
                ]
            }
        ]
    },
    {
        title: "Tamil Nadu CM Trophy Games",
        subtitle: "State Level Athletic & Martial Arts Championship",
        groups: [
            {
                year: "2025",
                items: [
                    { name: "K P Tharrun Durai", category: "College", result: "3rd Place" }
                ]
            }
        ]
    },
    {
        title: "Association Championship",
        subtitle: "District Level Martial Tournaments",
        groups: [
            {
                year: "2022 - 2023",
                items: [
                    { name: "S Sri Dharshini", category: "Sub Junior", result: "1st Place (District)" }
                ]
            }
        ]
    }
];

const Achievements = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedYear, setSelectedYear] = useState("all");

    // Extract all unique years
    const availableYears = useMemo(() => {
        const years = new Set();
        achievementSections.forEach(section => {
            section.groups.forEach(group => years.add(group.year));
        });
        return ["all", ...Array.from(years)];
    }, []);

    // Filter sections based on search and year
    const filteredSections = useMemo(() => {
        return achievementSections.map(section => {
            const matchingGroups = section.groups
                .filter(group => selectedYear === "all" || group.year === selectedYear)
                .map(group => {
                    const matchingItems = group.items.filter(item => {
                        const nameMatches = item.name.toLowerCase().includes(searchQuery.toLowerCase());
                        const categoryMatches = item.category.toLowerCase().includes(searchQuery.toLowerCase());
                        const resultMatches = item.result.toLowerCase().includes(searchQuery.toLowerCase());
                        return nameMatches || categoryMatches || resultMatches;
                    });
                    return { ...group, items: matchingItems };
                })
                .filter(group => group.items.length > 0);

            return { ...section, groups: matchingGroups };
        }).filter(section => section.groups.length > 0);
    }, [searchQuery, selectedYear]);

    return (
        <div
            className="relative min-h-screen bg-black text-white overflow-x-hidden pb-28"
            style={{ position: 'relative', background: 'transparent' }}
        >
            {/* Background canvas */}
            <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.65} speed={0.0005} />

            {/* Dark overlay for rich contrast */}
            <div className="fixed inset-0 bg-black/80 backdrop-blur-[1px] pointer-events-none z-0" />

            {/* ── Hero Banner ── */}
            <div className="relative w-full mt-[70px] sm:mt-[90px] md:mt-[100px] overflow-hidden z-10">
                <div className="relative w-full flex items-center justify-center">
                    <img
                        src="/wall of fame banner.png"
                        alt="Wall of Fame"
                        className="w-full h-auto object-contain object-center filter brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                </div>
            </div>

            {/* ── Page Header ── */}
            <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 pt-4 pb-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col items-center"
                >
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-3">
                        Wall of <span className="text-accent-gold">Fame</span>
                    </h1>

                    <div className="w-20 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full mb-4" />

                    <p className="text-white/80 text-base sm:text-lg font-light max-w-2xl mx-auto">
                        Celebrating our champion athletes, tournament achievers, and their historic milestones representing Yazh Silambam Academy.
                    </p>
                </motion.div>
            </div>

            {/* ── Filter & Search Toolbar ── */}
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                <div className="rounded-3xl bg-neutral-950/80 border border-white/10 p-4 sm:p-6 backdrop-blur-xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
                    
                    {/* Search Bar */}
                    <div className="relative w-full md:w-80">
                        <Search className="w-4 h-4 text-accent-gold absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by student name..."
                            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-neutral-900/90 border border-white/15 text-white text-sm focus:outline-none focus:border-accent-gold placeholder-white/40 transition-colors"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/50 hover:text-white px-2 py-0.5"
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    {/* Year Filter Pills */}
                    <div className="flex flex-wrap items-center gap-2 justify-center w-full md:w-auto">
                        <span className="text-xs text-white/50 flex items-center gap-1 mr-1 hidden sm:flex">
                            <Filter className="w-3.5 h-3.5 text-accent-gold" />
                            Year:
                        </span>
                        {availableYears.map((year) => (
                            <button
                                key={year}
                                onClick={() => setSelectedYear(year)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                                    selectedYear === year
                                        ? "bg-accent-gold text-white shadow-[0_0_15px_rgba(186,15,22,0.5)] scale-105"
                                        : "bg-neutral-900/80 hover:bg-neutral-800 text-white/70 hover:text-white border border-white/10"
                                }`}
                            >
                                {year === "all" ? "All Years" : year}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Achievements Table / Content List ── */}
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {filteredSections.length === 0 ? (
                    <div className="rounded-3xl bg-neutral-950/60 border border-white/10 p-12 text-center text-white/60">
                        <Medal className="w-12 h-12 text-accent-gold/40 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-white mb-1">No Achievements Found</h3>
                        <p className="text-sm">Try searching with a different name or clearing the year filter.</p>
                    </div>
                ) : (
                    filteredSections.map((section, sIndex) => {
                        const allRows = section.groups.flatMap(group =>
                            group.items.map(item => ({
                                name: item.name,
                                photo: item.photo || getStudentPhoto(item.name),
                                year: group.year,
                                category: item.category,
                                result: item.result
                            }))
                        );

                        return (
                            <motion.div
                                key={section.title || sIndex}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: sIndex * 0.1 }}
                                viewport={{ once: true }}
                                className="mb-14"
                            >
                                {/* Tournament Title & Subtitle */}
                                <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-4">
                                    <div>
                                        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white flex items-center gap-2.5">
                                            <Award className="w-6 h-6 text-accent-gold flex-shrink-0" />
                                            <span>{section.title}</span>
                                        </h2>
                                        {section.subtitle && (
                                            <p className="text-xs sm:text-sm text-white/60 mt-1 pl-8">
                                                {section.subtitle}
                                            </p>
                                        )}
                                    </div>
                                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-accent-gold/15 text-accent-gold border border-accent-gold/30 w-fit sm:self-center">
                                        {allRows.length} {allRows.length === 1 ? 'Medal' : 'Medals'}
                                    </span>
                                </div>

                                {/* Desktop Table View */}
                                <div className="hidden md:block rounded-3xl bg-neutral-950/75 border border-white/10 overflow-hidden backdrop-blur-xl shadow-2xl">
                                    <table className="w-full border-collapse text-left">
                                        <thead>
                                            <tr className="bg-neutral-900/90 border-b border-white/10 text-xs uppercase tracking-wider text-white/70">
                                                <th className="py-4 px-6 font-bold">Profile</th>
                                                <th className="py-4 px-6 font-bold">Athlete Name</th>
                                                <th className="py-4 px-6 font-bold">Academic Year</th>
                                                <th className="py-4 px-6 font-bold">Age Category</th>
                                                <th className="py-4 px-6 font-bold text-right">Result</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {allRows.map((row, index) => (
                                                <tr
                                                    key={index}
                                                    className="hover:bg-white/[0.04] transition-colors group"
                                                >
                                                    <td className="py-4 px-6">
                                                        <StudentPhoto name={row.name} photo={row.photo} />
                                                    </td>
                                                    <td className="py-4 px-6 font-bold text-white group-hover:text-accent-gold transition-colors text-base">
                                                        {row.name}
                                                    </td>
                                                    <td className="py-4 px-6 text-white/70 font-mono text-sm">
                                                        {row.year}
                                                    </td>
                                                    <td className="py-4 px-6">
                                                        <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-semibold">
                                                            {row.category}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-6 text-right">
                                                        <ResultBadge result={row.result} />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Mobile Card View */}
                                <div className="grid grid-cols-1 gap-3.5 md:hidden">
                                    {allRows.map((row, index) => (
                                        <div
                                            key={index}
                                            className="rounded-2xl bg-neutral-950/80 border border-white/10 p-4 backdrop-blur-md shadow-lg flex items-center justify-between gap-3"
                                        >
                                            <div className="flex items-center gap-3">
                                                <StudentPhoto name={row.name} photo={row.photo} />
                                                <div>
                                                    <h4 className="font-bold text-white text-sm">
                                                        {row.name}
                                                    </h4>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-white/80 font-medium">
                                                            {row.category}
                                                        </span>
                                                        <span className="text-[11px] text-white/50 font-mono">
                                                            {row.year}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex-shrink-0">
                                                <ResultBadge result={row.result} />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                            </motion.div>
                        );
                    })
                )}
            </div>

        </div>
    );
};

export default Achievements;
