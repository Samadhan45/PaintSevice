import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, Award, Shield, ArrowRight } from 'lucide-react';

const HeroSection = () => {
    return (
        <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
            {/* Decorative Elements - No blur */}
            <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400/10 dark:bg-blue-500/5 rounded-full" />
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400/10 dark:bg-purple-500/5 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/5 to-purple-400/5 dark:from-blue-500/5 dark:to-purple-500/5 rounded-full" />

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-6 py-20 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-5xl"
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 font-semibold text-sm mb-8"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-600 dark:bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600 dark:bg-blue-400"></span>
                        </span>
                        #1 Rated Painting Service in Pune
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight"
                    >
                        We Paint Your Dreams{' '}
                        <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-400 dark:to-blue-400">
                            Into Reality
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed"
                    >
                        Experience the perfect blend of artistry and precision. We transform homes across Pune with premium eco-friendly paints and expert craftsmanship.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
                    >
                        <Link
                            to="/contact"
                            className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            Get a Free Quote
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                        </Link>
                        <Link
                            to="/gallery"
                            className="px-8 py-4 bg-white dark:bg-slate-800 border-2 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-full font-bold text-lg hover:border-blue-500 dark:hover:border-blue-400 hover:scale-105 transition-all duration-300"
                        >
                            View Our Portfolio
                        </Link>
                    </motion.div>

                    {/* Trust Badges */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="inline-flex flex-wrap justify-center gap-8 px-10 py-8 bg-white dark:bg-slate-800 rounded-3xl border-2 border-gray-200 dark:border-slate-700"
                    >
                        <div className="flex items-center gap-4 text-gray-800 dark:text-white">
                            <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/30 border-2 border-green-300 dark:border-green-700 flex items-center justify-center">
                                <CheckCircle className="text-green-600 dark:text-green-400" size={28} />
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-3xl">500+</p>
                                <p className="text-sm text-gray-600 dark:text-slate-400">Projects Done</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-gray-800 dark:text-white">
                            <div className="w-14 h-14 rounded-2xl bg-yellow-100 dark:bg-yellow-900/30 border-2 border-yellow-300 dark:border-yellow-700 flex items-center justify-center">
                                <Award className="text-yellow-600 dark:text-yellow-400" size={28} />
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-3xl">10 Years</p>
                                <p className="text-sm text-gray-600 dark:text-slate-400">Experience</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-gray-800 dark:text-white">
                            <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-300 dark:border-blue-700 flex items-center justify-center">
                                <Shield className="text-blue-600 dark:text-blue-400" size={28} />
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-3xl">100%</p>
                                <p className="text-sm text-gray-600 dark:text-slate-400">Warranty</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default HeroSection;