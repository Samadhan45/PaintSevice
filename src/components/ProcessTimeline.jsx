import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Palette, Eraser, PaintRoller, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
    {
        id: 1,
        title: "Free Consultation",
        description: "We visit your space, discuss your vision, and provide a detailed, no-obligation estimate tailored to your needs.",
        icon: MessageSquare,
        color: "from-blue-400 to-cyan-400"
    },
    {
        id: 2,
        title: "Color Selection",
        description: "Our experts help you choose the perfect color palette to match your style, lighting, and existing decor.",
        icon: Palette,
        color: "from-purple-400 to-pink-400"
    },
    {
        id: 3,
        title: "Surface Preparation",
        description: "We meticulously clean, sand, and prime surfaces to ensure a flawless, long-lasting finish that stands the test of time.",
        icon: Eraser,
        color: "from-amber-400 to-orange-400"
    },
    {
        id: 4,
        title: "Professional Painting",
        description: "Our skilled team applies premium paint with precision, using modern techniques for even coverage and sharp lines.",
        icon: PaintRoller,
        color: "from-green-400 to-emerald-400"
    },
    {
        id: 5,
        title: "Final Inspection",
        description: "We conduct a thorough walkthrough with you to ensure every detail meets your satisfaction before we consider the job done.",
        icon: CheckCircle,
        color: "from-blue-500 to-indigo-500"
    }
];

const ProcessTimeline = () => {
    return (
        <section className="py-24 bg-slate-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-64 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block py-1 px-3 rounded-full bg-blue-500/10 text-blue-400 text-sm font-semibold mb-4 border border-blue-500/20"
                    >
                        How We Work
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Our Painting Process
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-slate-400 max-w-2xl mx-auto"
                    >
                        From the first consultation to the final reveal, we ensure a smooth, transparent, and hassle-free experience.
                    </motion.p>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 transform md:-translate-x-1/2" />

                    {/* Animated Line Progress */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="absolute left-8 md:left-1/2 top-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500 transform md:-translate-x-1/2 origin-top"
                    />

                    <div className="space-y-16 md:space-y-24">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                            >
                                {/* Empty space for the other side on desktop */}
                                <div className="hidden md:block w-1/2" />

                                {/* Center Dot */}
                                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-slate-900 border-4 border-slate-800 z-10 flex items-center justify-center shadow-xl shadow-black/50">
                                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${step.color}`} />
                                </div>

                                {/* Content Card */}
                                <div className={`ml-20 md:ml-0 w-[calc(100%-5rem)] md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                                    <div className="group relative bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
                                        <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-300`} />

                                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} p-0.5 mb-6 inline-block`}>
                                            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                                                <step.icon size={26} className="text-white" />
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                                        <p className="text-slate-400 leading-relaxed">{step.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-600/25"
                        >
                            Start Your Project
                            <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ProcessTimeline;
