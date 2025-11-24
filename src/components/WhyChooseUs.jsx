import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Clock, Users, Palette, ThumbsUp } from 'lucide-react';

const features = [
    {
        icon: Shield,
        title: "100% Quality Guarantee",
        description: "We stand behind our work with a comprehensive warranty on all painting projects."
    },
    {
        icon: Award,
        title: "Certified Professionals",
        description: "Our team consists of licensed and insured painting experts with years of experience."
    },
    {
        icon: Clock,
        title: "On-Time Delivery",
        description: "We respect your time and complete projects within the agreed timeline."
    },
    {
        icon: Users,
        title: "500+ Happy Customers",
        description: "Join hundreds of satisfied customers across Pune who trust us with their homes."
    },
    {
        icon: Palette,
        title: "Premium Materials",
        description: "We use only eco-friendly, premium quality paints from trusted brands."
    },
    {
        icon: ThumbsUp,
        title: "Free Consultation",
        description: "Get expert color consultation and project estimates at no cost."
    }
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
                    >
                        Why Choose Us
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
                    >
                        Your Trusted Painting Partner
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 dark:text-slate-400 text-lg max-w-2xl mx-auto"
                    >
                        We combine expertise, quality materials, and exceptional service to deliver outstanding results every time.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-gray-50 dark:bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-0.5 mb-6">
                                <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center">
                                    <feature.icon className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
