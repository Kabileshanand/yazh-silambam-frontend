import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        const timer = window.setTimeout(() => {
            setIsLoading(false);
            document.body.style.overflow = '';
        }, 2000);

        return () => {
            window.clearTimeout(timer);
            document.body.style.overflow = '';
        };
    }, [location.pathname, location.search, location.hash]);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 99999,
                        background: 'rgba(10, 10, 10, 0.72)',
                        backdropFilter: 'blur(3px)',
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: [0.95, 1.05, 0.95], opacity: 1 }}
                        transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative flex items-center justify-center"
                    >
                        {/* Glowing backdrop pulse */}
                        <div className="absolute w-24 h-24 rounded-full bg-red-600/30 blur-xl animate-pulse" />
                        
                        <img 
                            src="/Buffering.png" 
                            alt="Loading..." 
                            style={{
                                width: 'min(90px, 22vw)',
                                height: 'auto',
                                objectFit: 'contain',
                                filter: 'drop-shadow(0 0 16px rgba(186,15,22,0.8))'
                            }}
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
