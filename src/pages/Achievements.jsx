import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award } from 'lucide-react';

const normalizeName = (value) =>
    value.toLowerCase().replace(/[^a-z0-9]/g, '');

const studentPhotoMap = {
    [normalizeName('K P Tharrun Durai')]: '/Students%20Profile/K.P.%20Tharrun%20Durai.jpg',
    [normalizeName('A T Vishvanth')]: '/Students%20Profile/A.T.Vishvanth.jpg',
    [normalizeName('B Aradhana')]: '/Students%20Profile/B.Aradhana.jpg',
    [normalizeName('R Devendran')]: '/Students%20Profile/R.%20Devendran.jpg',
    [normalizeName('S Sri Dharshini')]: '/Students%20Profile/S.Sri%20Dharshini.jpg',
    [normalizeName('S Abirakshaya')]: '/Students%20Profile/S.%20Abirakashaya.jpg',
    [normalizeName('V Vivitha')]: '/Students%20Profile/Vivitha.jpg',
    [normalizeName('V Vivitha')]: '/Students%20Profile/Vivitha.jpg',
    [normalizeName('B Dharnesh')]: '/Students%20Profile/B.Dharnesh.jpg',
};

const getStudentPhoto = (name) => studentPhotoMap[normalizeName(name)] || null;

const AchievementsSilkBackground = () => {
    const canvasRef = useRef(null);
    const animationRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;

        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;

        let time = 0;
        const speed = 0.02;
        const scale = 2;
        const noiseIntensity = 0.8;

        const resizeCanvas = () => {
            const quality = window.innerWidth < 768 ? 0.34 : 0.42;
            canvas.width = Math.max(260, Math.floor(window.innerWidth * quality));
            canvas.height = Math.max(260, Math.floor(window.innerHeight * quality));
        };

        const noise = (x, y) => {
            const G = 2.71828;
            const rx = G * Math.sin(G * x);
            const ry = G * Math.sin(G * y);
            return (rx * ry * (1 + x)) % 1;
        };

        const animate = () => {
            const { width, height } = canvas;

            const gradient = ctx.createLinearGradient(0, 0, width, height);
            gradient.addColorStop(0, '#100807');
            gradient.addColorStop(0.45, '#211716');
            gradient.addColorStop(1, '#090505');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);

            const imageData = ctx.createImageData(width, height);
            const data = imageData.data;

            for (let y = 0; y < height; y += 1) {
                for (let x = 0; x < width; x += 1) {
                    const u = (x / width) * scale;
                    const v = (y / height) * scale;
                    const tOffset = speed * time;
                    const texX = u;
                    const texY = v + 0.03 * Math.sin(8.0 * texX - tOffset);

                    const pattern = 0.6 + 0.4 * Math.sin(
                        5.0 * (
                            texX + texY +
                            Math.cos(3.0 * texX + 5.0 * texY) +
                            0.02 * tOffset
                        ) +
                        Math.sin(20.0 * (texX + texY - 0.1 * tOffset))
                    );

                    const rnd = noise(x, y);
                    const intensity = Math.max(0, pattern - (rnd / 15.0) * noiseIntensity);
                    const index = (y * width + x) * 4;

                    data[index] = Math.floor(92 * intensity);
                    data[index + 1] = Math.floor(66 * intensity);
                    data[index + 2] = Math.floor(60 * intensity);
                    data[index + 3] = 255;
                }
            }

            ctx.putImageData(imageData, 0, 0);

            const overlayGradient = ctx.createRadialGradient(
                width / 2, height / 2, 0,
                width / 2, height / 2, Math.max(width, height) / 2
            );
            overlayGradient.addColorStop(0, 'rgba(214, 168, 79, 0.04)');
            overlayGradient.addColorStop(0.52, 'rgba(0, 0, 0, 0.16)');
            overlayGradient.addColorStop(1, 'rgba(0, 0, 0, 0.66)');
            ctx.fillStyle = overlayGradient;
            ctx.fillRect(0, 0, width, height);

            time += 1;
            animationRef.current = requestAnimationFrame(animate);
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
            <canvas ref={canvasRef} className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-gray-950"></div>
        </div>
    );
};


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
            <div className="w-full h-full bg-gold/15 text-gold flex items-center justify-center font-bold text-sm rounded-full border border-gold/30">
                {initials}
            </div>
        );
    }

    return (
        <img
            src={photo}
            alt={name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover rounded-full"
        />
    );
};

const Achievements = () => {


    const achievementSections = [
        {
            title: "School Education Department (RDS & BDS)",
            subtitle: "Sports & Games Achievements",
            groups: [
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
            groups: [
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

    return (
        <div className="relative min-h-screen bg-gray-900/90 text-white" style={{ position: 'relative' }}>

            <AchievementsSilkBackground />

            {/* ── Hero Banner Image ── */}
            <div className="w-full mt-[90px] md:mt-[110px] overflow-hidden relative z-10">
                <img
                    src="/wall of fame banner.png"
                    alt="Elite Performers"
                    className="w-full h-auto object-cover"
                />
            </div>

            <div className="relative w-full text-center z-10 py-8 md:py-12 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-wider mb-3 swing-text-reveal"
                        initial={{ backgroundPosition: '100% 0%' }}
                        animate={{ backgroundPosition: '0% 0%' }}
                        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
                    >
                        Wall of Fame
                    </motion.h1>
                    <motion.p
                        className="text-base md:text-lg text-gold font-semibold tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
                        initial={{ opacity: 0, letterSpacing: '0.4em' }}
                        animate={{ opacity: 1, letterSpacing: '0.05em' }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.6 }}
                    >
                        Celebrating Our Champions &amp; Their Remarkable Milestones
                    </motion.p>
                </motion.div>
            </div>

            <div className="page-container container">

                {achievementSections.map((section, sIndex) => {
                    const tableData = section.groups.flatMap(group =>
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
                            key={sIndex}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: sIndex * 0.1 }}
                            viewport={{ once: true }}
                            className="mt-8 mb-12"
                        >
                            <div className="mb-6 relative z-10">
                                <h2 className="text-2xl md:text-3xl font-bold text-gold">{section.title}</h2>
                                {section.subtitle && (
                                     <h3 className="text-sm md:text-base text-gray-400 font-medium mt-1">{section.subtitle}</h3>
                                 )}
                            </div>
                            <div className="glass-panel p-6 overflow-x-auto bg-white/5 backdrop-blur-md rounded-xl">
                                <table className="w-full border-collapse divide-y divide-gray-700">
                                    <thead>
                                        <tr className="bg-gray-800/30">
                                            <th className="text-left py-4 px-4 text-gold font-bold text-lg">Profile</th>
                                            <th className="text-left py-4 px-4 text-gold font-bold text-lg">Name</th>
                                            <th className="text-left py-4 px-4 text-gold font-bold text-lg">Year</th>
                                            <th className="text-left py-4 px-4 text-gold font-bold text-lg">Category</th>
                                            <th className="text-left py-4 px-4 text-gold font-bold text-lg">Result</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {tableData.map((row, index) => (
                                            <motion.tr
                                                key={index}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                viewport={{ once: true }}
                                                className="border-b border-gray-700/30 hover:bg-white/5 transition-colors"
                                            >
                                                <td className="py-4 px-4">
                                                    <div className="w-12 h-12 rounded-full overflow-hidden">
                                                        <StudentPhoto name={row.name} photo={row.photo} />
                                                    </div>
                                                </td>
                                                <td className="py-4 px-4 text-white font-semibold">{row.name}</td>
                                                <td className="py-4 px-4 text-gray-300 font-medium">{row.year}</td>
                                                <td className="py-4 px-4">
                                                    <span className="bg-gray-800 px-3 py-1 rounded text-sm text-gray-300">
                                                        {row.category}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4">
                                                    <span className={`font-semibold flex items-center gap-2 ${
                                                        row.result.toLowerCase().includes('1st')
                                                            ? 'text-[#EB4C4C]'
                                                            : row.result.toLowerCase().includes('2nd')
                                                                ? 'text-gray-300'
                                                                : 'text-orange-400'
                                                    }`}>
                                                        <span style={{ fontSize: '1.1rem' }}>
                                                            {row.result.toLowerCase().includes('1st') ? '🥇' :
                                                             row.result.toLowerCase().includes('2nd') ? '🥈' :
                                                             row.result.toLowerCase().includes('3rd') ? '🥉' :
                                                             '🏅'}
                                                        </span>
                                                        {row.result}
                                                    </span>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default Achievements;
