import React from 'react';
import { motion } from 'framer-motion';
import ColorVisualizer from '../components/ColorVisualizer';
import { Palette, Layout, Sun, Compass } from 'lucide-react';

const ColorConsultation = () => {
    return (
        <div className="pt-24 min-h-screen bg-slate-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <div className="relative z-10 text-center mb-16 px-6">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1562663474-d77185835d58?q=80&w=2070&auto=format&fit=crop"
                        alt="Color Consultation"
                        className="w-full h-full object-cover opacity-20 blur-sm"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-900" />
                </div>
                <div className="relative z-10 py-12">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
                    >
                        Color Consultation
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-300 max-w-2xl mx-auto"
                    >
                        Discover the perfect palette for your home. From Vastu-compliant colors to modern trends, we guide you every step of the way.
                    </motion.p>
                </div>
            </div>

            <div className="container mx-auto px-6 pb-20 relative z-10">
                {/* Visualizer Section */}
                <div className="mb-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Virtual Color Visualizer</h2>
                        <p className="text-slate-400">Upload a photo of your room or use our sample scenes to see how different colors look.</p>
                    </div>
                    <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                        <ColorVisualizer />
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                    <div className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-2xl border border-white/5 text-center hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group hover:-translate-y-2">
                        <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 mx-auto mb-6 border border-purple-500/30 group-hover:scale-110 transition-transform">
                            <Palette size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Custom Palettes</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Unique color schemes tailored to your furniture, flooring, and personal style.
                        </p>
                    </div>
                    <div className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-2xl border border-white/5 text-center hover:border-orange-500/30 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 group hover:-translate-y-2">
                        <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-400 mx-auto mb-6 border border-orange-500/30 group-hover:scale-110 transition-transform">
                            <Compass size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Vastu Compliance</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Expert advice on choosing colors that bring harmony and positive energy to your home.
                        </p>
                    </div>
                    <div className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-2xl border border-white/5 text-center hover:border-yellow-500/30 hover:shadow-xl hover:shadow-yellow-500/10 transition-all duration-300 group hover:-translate-y-2">
                        <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-400 mx-auto mb-6 border border-yellow-500/30 group-hover:scale-110 transition-transform">
                            <Sun size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Lighting Analysis</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            We analyze natural and artificial light to ensure colors look perfect at any time of day.
                        </p>
                    </div>
                    <div className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-2xl border border-white/5 text-center hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group hover:-translate-y-2">
                        <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 mx-auto mb-6 border border-blue-500/30 group-hover:scale-110 transition-transform">
                            <Layout size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Room Flow</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Create a cohesive look that flows seamlessly from your living room to the bedrooms.
                        </p>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-blue-900/50 to-slate-900/50 backdrop-blur-md border border-white/10 rounded-3xl p-12 text-center text-white relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Ready to transform your home?</h2>
                    <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto relative z-10">
                        Book a free consultation with our color experts today and take the guesswork out of painting.
                    </p>
                    <button className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-slate-900 rounded-xl font-bold hover:from-yellow-400 hover:to-yellow-500 transition-all shadow-lg shadow-yellow-500/20 relative z-10 transform hover:scale-105">
                        Book Free Consultation
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ColorConsultation;
