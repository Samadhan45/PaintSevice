import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Rajesh Patil",
        role: "Homeowner, Pune",
        project: "3BHK Interior",
        rating: 5,
        text: "Jyortirling Painters transformed our home completely. Their team was very respectful of our space and the 'Royal Play' texture work in the living room is the talk of our family gatherings!"
    },
    {
        id: 2,
        name: "Anjali Deshmukh",
        role: "Interior Designer",
        project: "Villa Renovation",
        rating: 5,
        text: "I have worked with many contractors, but the finishing quality provided by Jyortirling is unmatched. They understand the nuances of Indian homes and lighting perfectly."
    },
    {
        id: 3,
        name: "Suresh Kulkarni",
        role: "Shop Owner",
        project: "Commercial Exterior",
        rating: 5,
        text: "We needed our shop painted urgently before Diwali. They not only finished on time but also did a fantastic job with the weather-proof coating. Highly recommended."
    },
    {
        id: 4,
        name: "Meera Joshi",
        role: "Homeowner",
        project: "Kids Bedroom",
        rating: 4,
        text: "Very happy with the eco-friendly paints they used for my children's room. No smell, quick drying, and the cartoon stencils were a lovely surprise!"
    },
    {
        id: 5,
        name: "Vikram Shinde",
        role: "Architect",
        project: "Apartment Complex",
        rating: 5,
        text: "Professionalism at its best. From the initial quote to the final cleanup, everything was seamless. Their team is skilled and very polite."
    }
];

const TestimonialsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            handleNext();
        }, 5000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    const handleNext = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const handlePrev = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    return (
        <section className="py-24 bg-slate-900 overflow-hidden relative">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
                    >
                        Testimonials
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Trusted by Families Across Maharashtra
                    </motion.h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
                </div>

                <div className="relative max-w-4xl mx-auto h-[450px] flex items-center justify-center">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 }
                            }}
                            className="absolute w-full px-4"
                        >
                            <div className="bg-slate-800/40 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 text-center relative border border-white/5">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20">
                                    <Quote className="text-white w-6 h-6" />
                                </div>

                                <div className="flex justify-center gap-1 mb-8 mt-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={20}
                                            className={i < testimonials[currentIndex].rating ? "text-yellow-400 fill-yellow-400" : "text-slate-700"}
                                        />
                                    ))}
                                </div>

                                <p className="text-xl md:text-2xl text-slate-200 italic mb-8 relative z-10 font-light leading-relaxed">
                                    "{testimonials[currentIndex].text}"
                                </p>

                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">{testimonials[currentIndex].name}</h3>
                                    <p className="text-blue-400 font-medium text-sm uppercase tracking-wide">{testimonials[currentIndex].role}</p>
                                    <p className="text-slate-500 text-xs mt-2">{testimonials[currentIndex].project}</p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Controls */}
                    <button
                        onClick={handlePrev}
                        className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all z-20 border border-white/10 backdrop-blur-sm hover:scale-110"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={handleNext}
                        className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all z-20 border border-white/10 backdrop-blur-sm hover:scale-110"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-3 mt-8">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setDirection(index > currentIndex ? 1 : -1);
                                setCurrentIndex(index);
                            }}
                            className={`h-1.5 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-blue-500 w-8" : "bg-slate-700 w-2 hover:bg-slate-600"
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
