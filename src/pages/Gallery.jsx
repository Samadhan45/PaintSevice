import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectGallerySection from '../components/ProjectGallerySection';
import { projects } from '../data/projects';

const Gallery = () => {
    const [filter, setFilter] = useState('all');

    const categories = [
        { id: 'all', label: 'All Projects' },
        { id: 'interior', label: 'Interior' },
        { id: 'exterior', label: 'Exterior' }
    ];

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category === filter);

    return (
        <div className="min-h-screen bg-slate-900 pt-24 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* Hero Section */}
            <section className="relative z-10 py-16">
                <div className="container mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-bold text-white mb-6"
                    >
                        Our Portfolio
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-slate-400 max-w-2xl mx-auto"
                    >
                        Explore our transformative painting projects and see the quality we bring to every home.
                    </motion.p>
                </div>
            </section>

            {/* Filter Buttons */}
            <section className="py-8 sticky top-20 z-30 bg-slate-900/80 backdrop-blur-md border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setFilter(category.id)}
                                className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 border ${filter === category.id
                                    ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/20'
                                    : 'bg-slate-800/50 text-slate-400 border-white/5 hover:bg-slate-800 hover:text-white hover:border-white/10'
                                    }`}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-16 relative z-10">
                <ProjectGallerySection
                    projects={filteredProjects}
                    showCTA={true}
                />
            </section>
        </div>
    );
};

export default Gallery;
