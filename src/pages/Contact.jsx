import React from 'react';
import { motion } from 'framer-motion';
import MultiStepForm from '../components/MultiStepForm';
import ContactInfo from '../components/ContactInfo';
import FAQSection from '../components/FAQSection';
import TestimonialsSection from '../components/TestimonialsSection';

const Contact = () => {
    return (
        <div className="min-h-screen bg-slate-900 pt-24 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-64 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
            </div>

            {/* Hero Section */}
            <section className="relative z-10 py-16">
                <div className="container mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-bold mb-4 text-white"
                    >
                        Contact Us
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-slate-400 max-w-2xl mx-auto"
                    >
                        Get in touch with us directly or request a free quote below
                    </motion.p>
                </div>
            </section>

            {/* Contact Form and Info */}
            <section className="py-16 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <ContactInfo />
                        <MultiStepForm />
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <TestimonialsSection />

            {/* FAQ Section */}
            <FAQSection />
        </div>
    );
};

export default Contact;
