import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { createWhatsAppUrl, getEventPlanningMessage, getStayInquiryMessage } from '@/lib/whatsapp';

const HeroCanvas = React.lazy(() => import('./3d/HeroCanvas'));

export default function Hero() {
    return (
        <div className="relative h-screen w-full overflow-hidden bg-[#111111]">
            <div className="absolute inset-0 z-0">
                <Suspense fallback={
                    <div className="flex h-full w-full items-center justify-center bg-[#111111]">
                        <div className="text-[#A68945] animate-pulse font-sans text-sm tracking-[0.3em] uppercase">Loading Experience...</div>
                    </div>
                }>
                    <HeroCanvas />
                </Suspense>
            </div>
            {/* UI Overlay Layer */}
            <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center pb-20">

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="mb-6 font-sans text-xs tracking-[0.4em] uppercase text-[#A68945]"
                >
                    Experience Heritage & Luxury
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                    className="mb-8 font-serif text-5xl font-medium tracking-[0.05em] text-white md:text-7xl lg:text-[100px] leading-none drop-shadow-2xl"
                >
                    KRISHNA PALACE
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.9 }}
                    className="mb-12 max-w-3xl font-sans text-base font-light tracking-wide drop-shadow-md text-white/90 md:text-lg leading-relaxed"
                >
                    Immerse yourself in cinematic elegance, royal hospitality, and unforgettable moments in the heart of Palojori. A symphony of modern luxury and traditional grandeur awaits.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="pointer-events-auto flex flex-col space-y-4 sm:flex-row sm:space-x-8 sm:space-y-0"
                >
                    <a href={createWhatsAppUrl(getStayInquiryMessage())} target="_blank" rel="noopener noreferrer">
                        <Button variant="gold" size="lg" className="w-full sm:w-auto px-10 h-14 uppercase tracking-[0.2em] text-xs shadow-premium">
                            Book Your Stay
                        </Button>
                    </a>

                    <a href={createWhatsAppUrl(getEventPlanningMessage())} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto px-10 h-14 uppercase tracking-[0.2em] text-xs text-white border-white/30 hover:bg-white/10 hover:border-white transition-all duration-300">
                            Plan An Event
                        </Button>
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                className="pointer-events-none absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center"
            >
                <div className="h-16 w-[1px] bg-gradient-to-b from-white/10 via-white/40 to-transparent mb-4 overflow-hidden relative">
                    <motion.div 
                        className="absolute top-0 w-full h-[40%] bg-white"
                        animate={{ top: ['-40%', '140%'] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    />
                </div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Scroll to Explore</span>
            </motion.div>

            {/* Subtle Gradient Overlay for consistency */}
            <div className="absolute inset-0 z-[2] bg-gradient-overlay pointer-events-none" />
        </div>
    );
}
