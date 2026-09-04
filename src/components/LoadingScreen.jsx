import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (isLoading) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [isLoading]);

    useEffect(() => {
        // Fast, smooth initial entrance (1s max)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); 

        return () => {
            clearTimeout(timer);
            document.body.style.overflow = '';
        };
    }, []);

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
                        background: '#0a0a0a',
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

