import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { productData } from '../data/productData';

const ProductCatalogue = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = [
        'All',
        'Super Luxury Interior Wall Paints',
        'Royale Interior Wall Paints',
        'Apcolite Interior Wall Paints',
        'Economy Interior Wall Paints'
    ];

    const filteredProducts = activeCategory === 'All'
        ? productData
        : productData.filter(p => p.category === activeCategory);

    // Group products by category for "All" view
    const groupedProducts = activeCategory === 'All'
        ? categories.slice(1).map(cat => ({
            category: cat,
            products: productData.filter(p => p.category === cat)
        }))
        : [{ category: activeCategory, products: filteredProducts }];

    return (
        <div className="pt-24 min-h-screen bg-slate-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* Hero Header */}
            <div className="relative z-10 text-center mb-12 px-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
                >
                    Interior Wall <span className="text-blue-500">Paints</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-slate-400 max-w-2xl mx-auto text-lg"
                >
                    Choose from our wide range of interior paints, from economy to super luxury finishes.
                </motion.p>
            </div>

            {/* Category Tabs */}
            <div className="sticky top-20 z-40 bg-slate-900/80 backdrop-blur-md border-y border-white/5 shadow-lg mb-12">
                <div className="container mx-auto px-4 overflow-x-auto">
                    <div className="flex justify-center min-w-max py-4 gap-2">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white border border-white/5'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="container mx-auto px-4 pb-20 space-y-20 relative z-10">
                {groupedProducts.map((group) => (
                    group.products.length > 0 && (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-4">
                                <span className="text-blue-400">{group.category}</span>
                                <div className="h-px bg-gradient-to-r from-blue-500/50 to-transparent flex-1" />
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                                {group.products.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </motion.div>
                    )
                ))}
            </div>
        </div>
    );
};

export default ProductCatalogue;
