import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Share2, Droplet, Sun, Home } from 'lucide-react';
import { colorDatabase } from '../data/colorDatabase';

const ColorDetail = () => {
    const { id } = useParams();
    const color = colorDatabase.find(c => c.id === id);

    if (!color) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-900">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">Color Not Found</h2>
                    <Link to="/colors" className="text-blue-400 hover:underline">Back to Catalogue</Link>
                </div>
            </div>
        );
    }

    const complementaryColors = color.complementary.map(id => colorDatabase.find(c => c.id === id)).filter(Boolean);

    return (
        <div className="pt-24 min-h-screen bg-slate-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* Breadcrumb */}
            <div className="relative z-20 bg-slate-800/50 backdrop-blur-md border-b border-white/5 py-4">
                <div className="container mx-auto px-6 flex items-center gap-2 text-sm text-slate-400">
                    <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
                    <span>/</span>
                    <Link to="/colors" className="hover:text-blue-400 transition-colors">Colors</Link>
                    <span>/</span>
                    <span className="text-white font-medium">{color.name}</span>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12 relative z-10">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Left Column: Swatch */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="aspect-square rounded-3xl shadow-2xl mb-8 relative overflow-hidden border border-white/10"
                            style={{ backgroundColor: color.hex }}
                        >
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8 text-white">
                                <h1 className="text-4xl md:text-5xl font-bold mb-2">{color.name}</h1>
                                <p className="text-xl font-mono opacity-90">{color.code}</p>
                            </div>
                        </motion.div>

                        <div className="flex gap-4">
                            <button className="flex-1 py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg flex items-center justify-center gap-2">
                                <Droplet size={20} />
                                Order Sample
                            </button>
                            <button className="p-4 bg-slate-800/50 border border-white/10 rounded-xl text-slate-400 hover:text-red-500 hover:border-red-500/50 transition-colors shadow-sm backdrop-blur-sm">
                                <Heart size={24} />
                            </button>
                            <button className="p-4 bg-slate-800/50 border border-white/10 rounded-xl text-slate-400 hover:text-blue-400 hover:border-blue-400/50 transition-colors shadow-sm backdrop-blur-sm">
                                <Share2 size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div>
                        <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/5 mb-8">
                            <h2 className="text-2xl font-bold text-white mb-6">Color Profile</h2>
                            <p className="text-slate-300 text-lg mb-8 leading-relaxed font-light">
                                {color.description}
                            </p>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-4 bg-slate-900/50 rounded-xl border border-white/5">
                                    <span className="text-sm text-slate-500 block mb-1">Family</span>
                                    <span className="font-bold text-white">{color.family}</span>
                                </div>
                                <div className="p-4 bg-slate-900/50 rounded-xl border border-white/5">
                                    <span className="text-sm text-slate-500 block mb-1">Temperature</span>
                                    <span className="font-bold text-white">{color.temperature}</span>
                                </div>
                                <div className="p-4 bg-slate-900/50 rounded-xl border border-white/5">
                                    <span className="text-sm text-slate-500 block mb-1">Tonality</span>
                                    <span className="font-bold text-white">{color.tonality}</span>
                                </div>
                                <div className="p-4 bg-slate-900/50 rounded-xl border border-white/5">
                                    <span className="text-sm text-slate-500 block mb-1">LRV</span>
                                    <span className="font-bold text-white">--</span>
                                </div>
                            </div>
                        </div>

                        {/* Mood & Rooms */}
                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-white mb-4">Perfect For</h3>
                            <div className="flex flex-wrap gap-3">
                                {color.rooms.map(room => (
                                    <span key={room} className="px-4 py-2 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full text-sm font-medium flex items-center gap-2">
                                        <Home size={16} />
                                        {room}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-white mb-4">Mood</h3>
                            <div className="flex flex-wrap gap-3">
                                {color.mood.map(m => (
                                    <span key={m} className="px-4 py-2 bg-yellow-500/10 text-yellow-300 border border-yellow-500/20 rounded-full text-sm font-medium flex items-center gap-2">
                                        <Sun size={16} />
                                        {m}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Complementary Colors */}
                        {complementaryColors.length > 0 && (
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4">Goes Well With</h3>
                                <div className="grid grid-cols-3 gap-4">
                                    {complementaryColors.map(comp => (
                                        <Link key={comp.id} to={`/colors/${comp.id}`} className="group">
                                            <div
                                                className="h-20 rounded-xl mb-2 shadow-sm group-hover:shadow-md transition-all border border-white/10"
                                                style={{ backgroundColor: comp.hex }}
                                            />
                                            <p className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">{comp.name}</p>
                                            <p className="text-xs text-slate-500">{comp.code}</p>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ColorDetail;
