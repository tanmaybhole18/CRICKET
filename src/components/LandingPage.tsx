'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Trophy, Activity, BarChart3, ChevronRight, Zap } from 'lucide-react';

interface LandingPageProps {
    onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Background Overlay */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/60 to-[#050505] z-10" />
                    <motion.img
                        initial={{ scale: 1.2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.9 }}
                        transition={{ duration: 2.5, ease: "easeOut" }}
                        src="/box-cricket-turf-wide.png"
                        alt="Box Cricket Turf Facility"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="container relative z-20 px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                            Next-Gen Cricket Scoring
                        </span>
                        <h1 className="text-4xl md:text-8xl font-black tracking-tighter mb-6 leading-tight uppercase">
                            TURF SCORING <br />
                            <span className="bg-gradient-to-r from-emerald-400 via-blue-500 to-emerald-500 bg-clip-text text-transparent">
                                REDEFINED.
                            </span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed">
                            Professional scoring and point-table automation for your <strong>Small Leagues</strong> and <strong>Turf Tournaments</strong>. Manage every ball with professional precision.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                onClick={onStart}
                                size="lg"
                                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 h-14 text-lg font-bold group transition-all duration-300 hover:scale-105"
                            >
                                Launch Tournament <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>

                        </div>
                    </motion.div>
                </div>

                {/* Floating Elements */}
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-8 left-0 right-0 hidden md:flex flex-col items-center justify-center text-zinc-500 z-30"
                >
                    <div className="w-px h-12 bg-gradient-to-b from-emerald-500/50 to-transparent" />
                    <span className="text-[10px] uppercase tracking-[0.5em] font-bold mt-4">Scroll to explore</span>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="py-24 container px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <Zap className="w-8 h-8 text-emerald-500" />,
                            title: "Instant Scoring",
                            desc: "Record every ball with a lightning-fast interface designed for high-intensity turf play."
                        },
                        {
                            icon: <Activity className="w-8 h-8 text-blue-500" />,
                            title: "Live NRR Tracker",
                            desc: "Automatic Net Run Rate (NRR) calculations that update the league table instantly."
                        },
                        {
                            icon: <BarChart3 className="w-8 h-8 text-emerald-500" />,
                            title: "Advanced Data",
                            desc: "Deep dive into player stats, partnership logs, and ball-by-ball tournament analytics."
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group p-8 rounded-3xl bg-[#0a0a0a] border border-zinc-900 hover:border-zinc-700 transition-colors"
                        >
                            <div className="mb-6 p-4 rounded-2xl bg-zinc-900 w-fit group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-zinc-500 leading-relaxed text-lg">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 bg-emerald-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                <div className="container px-4 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                        <div className="text-center md:text-left">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">BUILT FOR SMALL LEAGUES</h2>
                            <p className="text-emerald-100 text-xl max-w-xl">
                                Optimized for Box Cricket and Turf tournaments. Professional-grade statistics for local heroes.
                            </p>
                        </div>
                        <div className="flex gap-12 text-white">
                            <div className="text-center">
                                <div className="text-5xl font-black mb-2">99%</div>
                                <div className="text-emerald-100 font-medium uppercase tracking-wider text-sm">Accuracy</div>
                            </div>
                            <div className="text-center">
                                <div className="text-5xl font-black mb-2">0.1s</div>
                                <div className="text-emerald-100 font-medium uppercase tracking-wider text-sm">Latency</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </div>
    );
}
