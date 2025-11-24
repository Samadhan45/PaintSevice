import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-slate-800/50 rounded-xl border border-gray-200 dark:border-white/5 p-4 flex flex-col h-full relative hover:border-blue-500/30 transition-all duration-300"
        >
            {/* Badges */}
            <div className="flex justify-between items-start mb-4">
                {product.isPopular ? (
                    <span className="bg-cyan-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                        Most Popular
                    </span>
                ) : (
                    <span></span>
                )}
                <button className="text-gray-400 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                    <Heart size={20} />
                </button>
            </div>

            {/* Product Image */}
            <div className="flex-1 flex items-center justify-center mb-6">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-40 object-contain"
                />
            </div>

            {/* Product Info */}
            <div className="text-center mb-4">
                <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-4 min-h-[40px] flex items-center justify-center">
                    {product.name}
                </h3>

                {/* Features List */}
                <ul className="text-xs text-gray-600 dark:text-slate-400 space-y-1 mb-4 text-left pl-4 list-disc">
                    {product.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                    ))}
                </ul>

                {/* Price */}
                <div className="mb-1">
                    <span className="text-xs text-gray-500 dark:text-slate-500">MRP </span>
                    <span className="font-bold text-gray-900 dark:text-white">₹ {product.price}</span>
                </div>
                <p className="text-[10px] text-gray-500 dark:text-slate-500">(Inclusive of all taxes) per L*</p>
            </div>

            {/* Compare Action */}
            <div className="mt-auto pt-4 border-t border-gray-200 dark:border-white/5 flex items-center justify-center gap-2 cursor-pointer group">
                <div className="w-4 h-4 border-2 border-gray-300 dark:border-slate-600 rounded-sm group-hover:border-blue-600 dark:group-hover:border-blue-400 transition-colors flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity rounded-[1px]" />
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Compare
                </span>
            </div>
        </motion.div>
    );
};

export default ProductCard;
