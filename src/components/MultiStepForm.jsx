import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, ChevronLeft, Calendar, Home, PaintBucket, Clock } from 'lucide-react';

const steps = [
    { id: 1, title: "Service Type" },
    { id: 2, title: "Project Details" },
    { id: 3, title: "Contact Info" },
    { id: 4, title: "Schedule" }
];

const MultiStepForm = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        serviceType: '',
        area: '',
        timeline: '',
        name: '',
        phone: '',
        email: '',
        date: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleNext = () => {
        if (currentStep < steps.length) setCurrentStep(prev => prev + 1);
    };

    const handlePrev = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Handle form submission logic here
    };

    const updateFormData = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    if (isSubmitted) {
        return (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-12 text-center border border-slate-700/50">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-400">
                    <Check size={40} />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Request Received!</h2>
                <p className="text-slate-400 mb-8">
                    Thank you for contacting us. Our team will review your details and get back to you shortly with a quote.
                </p>
                <button
                    onClick={() => window.location.href = '/'}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-slate-700/50">
            {/* Progress Bar */}
            <div className="bg-slate-900/50 p-6 border-b border-slate-700/50">
                <div className="flex justify-between items-center relative">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-700 -z-0" />
                    <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-500 -z-0 transition-all duration-300"
                        style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                    />
                    {steps.map((step) => (
                        <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${currentStep >= step.id ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400'
                                    }`}
                            >
                                {currentStep > step.id ? <Check size={16} /> : step.id}
                            </div>
                            <span className={`text-xs font-medium hidden sm:block ${currentStep >= step.id ? 'text-blue-400' : 'text-slate-500'}`}>
                                {step.title}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Form Content */}
            <div className="p-8">
                <form onSubmit={handleSubmit}>
                    <AnimatePresence mode="wait">
                        {currentStep === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-bold text-white mb-6">What service do you need?</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {['Interior Painting', 'Exterior Painting', 'Wood Polishing', 'Waterproofing'].map((type) => (
                                        <button
                                            type="button"
                                            key={type}
                                            onClick={() => updateFormData('serviceType', type)}
                                            className={`p-6 rounded-xl border-2 text-left transition-all ${formData.serviceType === type
                                                ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                                                : 'border-slate-700 hover:border-slate-600 text-slate-400 hover:bg-slate-800'
                                                }`}
                                        >
                                            <span className="font-semibold">{type}</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {currentStep === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-bold text-white mb-6">Tell us about the project</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Approximate Area (sq. ft)</label>
                                        <div className="relative">
                                            <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                            <input
                                                type="number"
                                                value={formData.area}
                                                onChange={(e) => updateFormData('area', e.target.value)}
                                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white placeholder-slate-600"
                                                placeholder="e.g. 1200"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Desired Timeline</label>
                                        <div className="relative">
                                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                            <select
                                                value={formData.timeline}
                                                onChange={(e) => updateFormData('timeline', e.target.value)}
                                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none appearance-none text-white"
                                            >
                                                <option value="" className="bg-slate-900 text-slate-400">Select timeline</option>
                                                <option value="immediate" className="bg-slate-900">Immediately</option>
                                                <option value="1-week" className="bg-slate-900">Within 1 week</option>
                                                <option value="1-month" className="bg-slate-900">Within 1 month</option>
                                                <option value="flexible" className="bg-slate-900">Flexible</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {currentStep === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-bold text-white mb-6">Your Contact Information</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => updateFormData('name', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white placeholder-slate-600"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => updateFormData('phone', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white placeholder-slate-600"
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => updateFormData('email', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white placeholder-slate-600"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {currentStep === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-bold text-white mb-6">Preferred Consultation Date</h3>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Select Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                        <input
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => updateFormData('date', e.target.value)}
                                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white [color-scheme:dark]"
                                        />
                                    </div>
                                </div>
                                <div className="bg-blue-500/10 p-4 rounded-xl text-blue-400 text-sm border border-blue-500/20">
                                    <p>Note: We will confirm the exact time slot via phone call.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex justify-between mt-8 pt-6 border-t border-slate-700/50">
                        <button
                            type="button"
                            onClick={handlePrev}
                            disabled={currentStep === 1}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors ${currentStep === 1
                                ? 'text-slate-600 cursor-not-allowed'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <ChevronLeft size={20} /> Back
                        </button>

                        {currentStep < steps.length ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-blue-600/30"
                            >
                                Next Step <ChevronRight size={20} />
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="flex items-center gap-2 px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-green-600/30"
                            >
                                Submit Request <Check size={20} />
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MultiStepForm;
