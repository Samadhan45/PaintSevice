import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Sun, Palette, Hammer, ArrowRight } from 'lucide-react';

const services = [
    {
        id: 1,
        title: "Interior Painting",
        description: "Transform your living spaces with flawless finishes and color consultations.",
        icon: Home,
        gradient: "from-blue-400 to-blue-600"
    },
    {
        id: 2,
        title: "Exterior Painting",
        description: "Protect and beautify your home's exterior with weather-resistant coatings.",
        icon: Sun,
        gradient: "from-orange-400 to-red-500"
    },
    {
        id: 3,
        title: "Texture & Design",
        description: "Add depth and character to your walls with unique textures and patterns.",
        icon: Palette,
        gradient: "from-purple-400 to-pink-500"
    },
    {
        id: 4,
        title: "Wood & Metal Finishing",
        description: "Restore and protect your furniture, decks, and fences with expert care.",
        icon: Hammer,
        gradient: "from-amber-400 to-orange-500"
    }
];

const ServicesSection = () => {
    return (
        <section className="py-24 bg-gray-50 dark:bg-slate-900 relative overflow-hidden transition-colors duration-300" id="services">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
                    >
                        Our Services
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
                    >
                        Professional Painting Solutions
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 dark:text-slate-400 text-lg max-w-2xl mx-auto"
                    >
                        From residential to commercial projects, we deliver exceptional results with premium materials and expert craftsmanship.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Gradient Background on Hover */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />

                            {/* Icon */}
                            <div className={`relative w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${service.gradient} p-0.5`}>
                                <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center">
                                    <service.icon className="w-8 h-8 text-gray-900 dark:text-white" />
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 dark:text-slate-400 mb-6 leading-relaxed">
                                {service.description}
                            </p>

                            {/* Learn More Link */}
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-3 transition-all"
                            >
                                Learn More
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
