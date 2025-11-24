import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ProjectGallerySection = ({ limit, projects: propProjects }) => {
    const displayedProjects = propProjects || (limit ? projects.slice(0, limit) : projects);

    return (
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/2 w-full h-full bg-gradient-to-b from-slate-900 via-slate-900 to-blue-900/10 pointer-events-none -translate-x-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-purple-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
                    >
                        Portfolio
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Our Recent Transformations
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-slate-400 max-w-2xl mx-auto"
                    >
                        See the difference professional painting makes. Browse our gallery of stunning interior and exterior makeovers.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {displayedProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group bg-slate-800/40 backdrop-blur-md rounded-3xl p-6 border border-white/5 hover:border-white/10 transition-all duration-500 hover:-translate-y-2"
                        >
                            <div className="mb-8">
                                <div className="relative w-full h-[300px] sm:h-[400px] overflow-hidden rounded-2xl shadow-2xl">
                                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                    <img
                                        src={project.afterImage}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center justify-between">
                                    <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wide">
                                        {project.category}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{project.title}</h3>
                                <p className="text-slate-400 leading-relaxed line-clamp-2">
                                    {project.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {limit && (
                    <div className="text-center mt-16">
                        <Link
                            to="/gallery"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                        >
                            View All Projects
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProjectGallerySection;
