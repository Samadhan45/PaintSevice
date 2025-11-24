import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
    {
        question: "How much does a typical painting project cost?",
        answer: "Costs vary based on room size, paint quality, and project complexity. Interior rooms typically range from ₹8,000-₹25,000. We provide free, detailed quotes after assessing your space."
    },
    {
        question: "How long does it take to paint a room?",
        answer: "A standard room (12x12 ft) takes 1-2 days including preparation and drying time. Larger projects or multiple rooms may take 3-7 days. We'll provide a detailed timeline in your quote."
    },
    {
        question: "Do I need to move my furniture?",
        answer: "We can help move furniture to the center of the room and cover it with protective sheets. For valuable or fragile items, we recommend moving them to another room beforehand."
    },
    {
        question: "What preparation work is included?",
        answer: "Our service includes surface cleaning, filling cracks and holes, sanding rough areas, and applying primer. We ensure a smooth, professional finish that lasts."
    },
    {
        question: "Do you provide a warranty?",
        answer: "Yes! We offer a 2-year warranty on workmanship and a 5-year warranty on premium paints. If you notice any peeling or defects, we'll fix it at no cost."
    },
    {
        question: "Can you help me choose colors?",
        answer: "Absolutely! We offer free color consultation services. Our experts can recommend palettes based on your style, lighting, and room purpose. Try our online color visualizer too!"
    }
];

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-slate-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 max-w-3xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4 block">
                        Common Questions
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-lg text-slate-400">
                        Got questions? We've got answers. Can't find what you're looking for? Contact us!
                    </p>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`bg-slate-800/40 backdrop-blur-sm rounded-xl overflow-hidden border transition-all duration-300 ${openIndex === index ? 'border-blue-500/30 shadow-lg shadow-blue-500/5' : 'border-white/5 hover:border-white/10'
                                }`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors focus:outline-none"
                                aria-expanded={openIndex === index}
                            >
                                <div className="flex items-center gap-4">
                                    <HelpCircle size={20} className={`flex-shrink-0 transition-colors ${openIndex === index ? 'text-blue-400' : 'text-slate-500'}`} />
                                    <span className={`font-semibold pr-4 transition-colors ${openIndex === index ? 'text-blue-400' : 'text-white'}`}>
                                        {faq.question}
                                    </span>
                                </div>
                                <ChevronDown
                                    className={`w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-blue-400' : ''
                                        }`}
                                />
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6 pt-0 pl-[52px] text-slate-400 leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
