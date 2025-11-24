import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const ColorCard = ({ color }) => {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
        >
            {/* Color Swatch */}
            <div
                className="h-48 w-full relative"
                style={{ backgroundColor: color.hex }}
            >
                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                    <Link
                        to={`/colors/${color.id}`}
                        className="p-3 bg-white rounded-full text-slate-900 hover:text-blue-600 shadow-lg hover:scale-110 transition-all"
                        title="View Details"
                    >
                        <Eye size={22} />
                    </Link>
                    <button
                        className="p-3 bg-white rounded-full text-slate-900 hover:text-red-500 shadow-lg hover:scale-110 transition-all"
                        title="Add to Favorites"
                    >
                        <Heart size={22} />
                    </button>
                </div>
            </div>

            {/* Color Info */}
            <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-slate-900 text-lg">{color.name}</h3>
                    <span className="text-sm font-mono text-slate-400 bg-slate-50 px-2 py-1 rounded-md">{color.code}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 bg-slate-50 text-slate-600 text-[11px] font-medium uppercase tracking-wider rounded-full border border-slate-100">
                        {color.family}
                    </span>
                    <span className="px-2.5 py-1 bg-slate-50 text-slate-600 text-[11px] font-medium uppercase tracking-wider rounded-full border border-slate-100">
                        {color.temperature}
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export default ColorCard;
