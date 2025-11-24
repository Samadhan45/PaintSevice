import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, ChevronUp, ArrowLeft, Send } from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

// Mock Data (In a real app, this would come from an API or context)
const servicesData = {
    1: {
        title: "Interior Painting",
        subtitle: "Transform your living spaces with flawless finishes.",
        description: "Our interior painting service is designed to breathe new life into your home. We handle everything from wall preparation to the final coat, ensuring a smooth, durable, and beautiful finish. Whether you're looking to refresh a single room or repaint your entire house, our team of experts is here to help.",
        benefits: [
            "Expert color consultation",
            "Dust-free sanding and preparation",
            "Premium low-VOC paints",
            "Furniture protection and cleanup"
        ],
        beforeImage: "https://images.unsplash.com/photo-1562663474-d77185835d58?q=80&w=2070&auto=format&fit=crop", // Old/Plain room
        afterImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop", // Renovated room
        pricing: [
            { title: "Basic Refresh", price: "₹25/sq.ft", features: ["1 Coat Primer", "2 Coats Emulsion", "Basic Cleaning"] },
            { title: "Premium Finish", price: "₹45/sq.ft", features: ["2 Coats Primer", "2 Coats Premium Emulsion", "Wall Repair", "Deep Cleaning"] },
            { title: "Luxury Royale", price: "₹80/sq.ft", features: ["Waterproofing", "3 Coats Luxury Paint", "Texture Options", "5-Year Warranty"] }
        ],
        faqs: [
            { question: "How long does it take to paint a room?", answer: "A standard 12x12 room usually takes 1-2 days depending on the condition of the walls." },
            { question: "Do I need to move my furniture?", answer: "We request you to move small items. We will help move and cover heavy furniture." }
        ]
    },
    2: {
        title: "Exterior Painting",
        subtitle: "Protect and beautify your home's exterior.",
        description: "Your home's exterior faces the harshest elements. Our exterior painting service not only improves curb appeal but also provides a protective shield against sun, rain, and dust. We use high-quality weather-resistant paints to ensure long-lasting results.",
        benefits: [
            "Weather-proof coatings",
            "Crack filling and waterproofing",
            "Anti-fungal and anti-algal treatments",
            "High-durability finishes"
        ],
        beforeImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
        afterImage: "https://images.unsplash.com/photo-1600596542815-3ad3030eb269?q=80&w=2070&auto=format&fit=crop",
        pricing: [
            { title: "Standard Protection", price: "₹30/sq.ft", features: ["Pressure Wash", "1 Coat Primer", "2 Coats Exterior Paint"] },
            { title: "Ultimate Shield", price: "₹55/sq.ft", features: ["Crack Filling", "Waterproofing", "High-Performance Paint", "7-Year Warranty"] }
        ],
        faqs: [
            { question: "What is the best time for exterior painting?", answer: "Dry seasons (Winter/Summer) are best. Avoid monsoon season for exterior work." }
        ]
    },
    // Fallback for other IDs
    default: {
        title: "Professional Service",
        subtitle: "Quality you can trust.",
        description: "We offer top-tier painting services tailored to your needs.",
        benefits: ["Professional Team", "Quality Materials", "On-time Completion"],
        beforeImage: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop",
        afterImage: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop",
        pricing: [],
        faqs: []
    }
};

const ServiceDetail = () => {
    const { id } = useParams();
    const service = servicesData[id] || servicesData.default;
    const [openFaq, setOpenFaq] = useState(null);

    return (
        <div className="bg-slate-900 min-h-screen pb-20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
            </div>

            {/* Hero Banner */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src={service.afterImage} alt={service.title} className="w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />
                </div>
                <div className="relative z-10 text-center px-6 mt-16">
                    <Link to="/" className="inline-flex items-center gap-2 text-blue-400 hover:text-white mb-8 transition-colors font-medium">
                        <ArrowLeft size={20} /> Back to Home
                    </Link>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
                    >
                        {service.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed"
                    >
                        {service.subtitle}
                    </motion.p>
                </div>
            </div>

            <div className="container mx-auto px-6 -mt-24 relative z-20">
                {/* Overview & Benefits */}
                <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 mb-16 border border-white/5">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4 block">
                                Overview
                            </span>
                            <h2 className="text-3xl font-bold text-white mb-6">Transform Your Space</h2>
                            <p className="text-slate-400 text-lg leading-relaxed mb-8">
                                {service.description}
                            </p>
                            <h3 className="text-xl font-bold text-white mb-6">Key Benefits</h3>
                            <ul className="space-y-4">
                                {service.benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-center gap-4 text-slate-300">
                                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30">
                                            <Check size={16} />
                                        </div>
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-50" />
                            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                                <BeforeAfterSlider beforeImage={service.beforeImage} afterImage={service.afterImage} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pricing */}
                {service.pricing.length > 0 && (
                    <div className="mb-24">
                        <div className="text-center mb-12">
                            <span className="text-purple-400 font-semibold tracking-wider uppercase text-sm mb-4 block">
                                Pricing Plans
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white">Transparent Pricing</h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {service.pricing.map((plan, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 group"
                                >
                                    <h3 className="text-xl font-bold text-white mb-2">{plan.title}</h3>
                                    <div className="text-3xl font-bold text-blue-400 mb-6">{plan.price}</div>
                                    <ul className="space-y-4 mb-8">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-3 text-slate-400 text-sm">
                                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:bg-blue-400 transition-colors" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <button className="w-full py-3 rounded-xl bg-white/5 text-white font-semibold hover:bg-blue-600 border border-white/10 hover:border-blue-500 transition-all">
                                        Choose Plan
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* FAQ */}
                {service.faqs.length > 0 && (
                    <div className="max-w-3xl mx-auto mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
                        </div>
                        <div className="space-y-4">
                            {service.faqs.map((faq, index) => (
                                <div key={index} className="bg-slate-800/40 backdrop-blur-sm rounded-xl border border-white/5 overflow-hidden transition-colors hover:border-white/10">
                                    <button
                                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                        className="w-full flex items-center justify-between p-6 text-left font-semibold text-white hover:bg-white/5 transition-colors focus:outline-none"
                                    >
                                        {faq.question}
                                        {openFaq === index ? <ChevronUp size={20} className="text-blue-400" /> : <ChevronDown size={20} className="text-slate-500" />}
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <div className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                                                    {faq.answer}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Contact Form */}
                <div className="max-w-2xl mx-auto bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 border border-white/10">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Start?</h2>
                        <p className="text-slate-400">Fill out the form below to get your free quote for <span className="text-blue-400">{service.title}</span>.</p>
                    </div>
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder:text-slate-600" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
                                <input type="tel" className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder:text-slate-600" placeholder="+91 98765 43210" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                            <textarea rows="4" className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder:text-slate-600" placeholder="Tell us about your project..."></textarea>
                        </div>
                        <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 transform hover:scale-[1.02]">
                            <Send size={20} />
                            Get Free Quote
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default ServiceDetail;
