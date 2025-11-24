import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Shield } from 'lucide-react';

const AboutSection = () => {
    return (
        <section className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors duration-300" id="about">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-0 w-1/2 h-1/2 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-2 gap-6"
                    >
                        <div className="space-y-6 mt-12">
                            <img
                                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800&auto=format&fit=crop"
                                alt="Professional painter working in Pune"
                                className="rounded-2xl w-full h-64 object-cover border border-gray-200 dark:border-white/5 hover:scale-105 transition-transform duration-500"
                            />
                            <div className="p-6 bg-gray-100 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-white/5">
                                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">10+</h3>
                                <p className="text-gray-600 dark:text-slate-400 text-sm">Years of Excellence</p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="p-6 bg-blue-50 dark:bg-blue-600/10 backdrop-blur-sm rounded-2xl border border-blue-200 dark:border-blue-500/20">
                                <h3 className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">500+</h3>
                                <p className="text-blue-700 dark:text-blue-200/80 text-sm">Happy Customers</p>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"
                                alt="Finished interior painting in Pune"
                                className="rounded-2xl w-full h-64 object-cover border border-gray-200 dark:border-white/5 hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4 block">
                            About Us
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                            Pune's Trusted Painting Experts
                        </h2>
                        <p className="text-gray-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                            With over a decade of experience serving Pune and surrounding areas, we've built our reputation on quality workmanship, reliability, and customer satisfaction. Our team of skilled professionals uses only premium eco-friendly paints to transform your spaces.
                        </p>

                        {/* Benefits Grid */}
                        <div className="grid grid-cols-2 gap-6 mb-8">
                            {[
                                { icon: Award, title: "Certified Experts", desc: "Licensed professionals" },
                                { icon: Users, title: "500+ Projects", desc: "Completed successfully" },
                                { icon: Clock, title: "On-Time Delivery", desc: "Always punctual" },
                                { icon: Shield, title: "100% Warranty", desc: "Quality guaranteed" }
                            ].map((benefit, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                        <benefit.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">{benefit.title}</h4>
                                        <p className="text-gray-600 dark:text-slate-400 text-xs">{benefit.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
