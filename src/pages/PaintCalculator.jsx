import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Check, RefreshCw, Home, ArrowRight } from 'lucide-react';
import { pricingData } from '../data/pricingData';

const PaintCalculator = () => {
    const [step, setStep] = useState(1);
    const [paintType, setPaintType] = useState('fresh'); // Default to fresh as per request
    const [space, setSpace] = useState('interior');
    const [area, setArea] = useState('');
    const [showResults, setShowResults] = useState(false);

    const handleCalculate = () => {
        if (!area || isNaN(area)) return;
        setShowResults(true);
    };

    const handleReset = () => {
        setStep(1);
        setArea('');
        setShowResults(false);
    };

    const calculateCost = (min, max) => {
        const minCost = min * parseFloat(area);
        const maxCost = max * parseFloat(area);
        return {
            min: minCost.toLocaleString('en-IN'),
            max: maxCost.toLocaleString('en-IN')
        };
    };

    const products = pricingData[paintType][space];

    return (
        <div className="pt-24 min-h-screen bg-slate-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* Hero Header */}
            <div className="relative z-10 text-center mb-12 px-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-4"
                >
                    Paint Budget Planner
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-400 max-w-2xl mx-auto text-lg"
                >
                    Get a quick estimate for your painting project based on your area and product choice.
                </motion.p>
            </div>

            <div className="container mx-auto px-4 pb-20 relative z-10">
                <div className="max-w-5xl mx-auto">
                    {/* Calculator Card */}
                    <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-white/10">
                        <div className="grid md:grid-cols-3 min-h-[600px]">
                            {/* Left Sidebar - Steps */}
                            <div className="bg-slate-900/80 p-8 text-white hidden md:block border-r border-white/5">
                                <div className="space-y-8">
                                    <div className={`flex items-center gap-4 transition-colors ${step >= 1 ? 'text-blue-400' : 'text-slate-600'}`}>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 font-bold transition-all ${step >= 1 ? 'border-blue-400 bg-blue-400/10 shadow-lg shadow-blue-400/20' : 'border-slate-700 bg-slate-800'}`}>1</div>
                                        <span className="font-medium tracking-wide">Paint Type</span>
                                    </div>
                                    <div className={`flex items-center gap-4 transition-colors ${step >= 2 ? 'text-blue-400' : 'text-slate-600'}`}>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 font-bold transition-all ${step >= 2 ? 'border-blue-400 bg-blue-400/10 shadow-lg shadow-blue-400/20' : 'border-slate-700 bg-slate-800'}`}>2</div>
                                        <span className="font-medium tracking-wide">Select Space</span>
                                    </div>
                                    <div className={`flex items-center gap-4 transition-colors ${step >= 3 ? 'text-blue-400' : 'text-slate-600'}`}>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 font-bold transition-all ${step >= 3 ? 'border-blue-400 bg-blue-400/10 shadow-lg shadow-blue-400/20' : 'border-slate-700 bg-slate-800'}`}>3</div>
                                        <span className="font-medium tracking-wide">Carpet Area</span>
                                    </div>
                                </div>

                                <div className="mt-20 p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                                    <h4 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
                                        <Calculator size={18} /> Pro Tip
                                    </h4>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        Measure the length and width of your floor to get the carpet area. We'll calculate the wall area automatically!
                                    </p>
                                </div>
                            </div>

                            {/* Right Content - Form */}
                            <div className="col-span-2 p-8 md:p-12 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
                                {!showResults ? (
                                    <div className="space-y-8 h-full flex flex-col justify-center">
                                        {/* Step 1: Paint Type */}
                                        <div className={step === 1 ? 'block animate-fadeIn' : 'hidden'}>
                                            <h2 className="text-3xl font-bold text-white mb-8">Select Painting Type</h2>
                                            <div className="grid grid-cols-1 gap-4">
                                                <button
                                                    onClick={() => { setPaintType('fresh'); setStep(2); }}
                                                    className={`p-6 rounded-2xl border-2 text-left transition-all group ${paintType === 'fresh' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 bg-slate-800/50 hover:border-blue-500/50 hover:bg-slate-800'}`}
                                                >
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors">Fresh Painting</span>
                                                        {paintType === 'fresh' && <div className="bg-blue-500 rounded-full p-1"><Check size={14} className="text-white" /></div>}
                                                    </div>
                                                    <p className="text-slate-400 text-sm">For new walls or complete repainting</p>
                                                </button>
                                                {/* Add Repainting option later if needed */}
                                            </div>
                                        </div>

                                        {/* Step 2: Space */}
                                        <div className={step === 2 ? 'block animate-fadeIn' : 'hidden'}>
                                            <h2 className="text-3xl font-bold text-white mb-8">Select Space</h2>
                                            <div className="grid grid-cols-2 gap-6">
                                                <button
                                                    onClick={() => { setSpace('interior'); setStep(3); }}
                                                    className={`p-8 rounded-2xl border-2 text-center transition-all group ${space === 'interior' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 bg-slate-800/50 hover:border-blue-500/50 hover:bg-slate-800'}`}
                                                >
                                                    <Home className={`mx-auto mb-4 transition-colors ${space === 'interior' ? 'text-blue-400' : 'text-slate-500 group-hover:text-blue-400'}`} size={40} />
                                                    <span className="font-bold text-lg text-white block">Interior</span>
                                                </button>
                                                <button
                                                    onClick={() => { setSpace('exterior'); setStep(3); }}
                                                    className={`p-8 rounded-2xl border-2 text-center transition-all group ${space === 'exterior' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 bg-slate-800/50 hover:border-blue-500/50 hover:bg-slate-800'}`}
                                                >
                                                    <Home className={`mx-auto mb-4 transition-colors ${space === 'exterior' ? 'text-blue-400' : 'text-slate-500 group-hover:text-blue-400'}`} size={40} />
                                                    <span className="font-bold text-lg text-white block">Exterior</span>
                                                </button>
                                            </div>
                                            <button onClick={() => setStep(1)} className="mt-8 text-slate-500 hover:text-white text-sm font-medium flex items-center gap-2 transition-colors">
                                                <ArrowRight className="rotate-180" size={16} /> Back to Paint Type
                                            </button>
                                        </div>

                                        {/* Step 3: Area */}
                                        <div className={step === 3 ? 'block animate-fadeIn' : 'hidden'}>
                                            <h2 className="text-3xl font-bold text-white mb-8">Enter Carpet Area</h2>
                                            <div className="mb-8">
                                                <label className="block text-sm font-medium text-slate-400 mb-3">Area in Square Feet (sq ft)</label>
                                                <input
                                                    type="number"
                                                    value={area}
                                                    onChange={(e) => setArea(e.target.value)}
                                                    placeholder="e.g. 1000"
                                                    className="w-full px-6 py-4 rounded-xl bg-slate-900 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-xl placeholder:text-slate-600 transition-all"
                                                    autoFocus
                                                />
                                            </div>
                                            <div className="flex gap-4">
                                                <button onClick={() => setStep(2)} className="px-6 py-4 text-slate-500 hover:text-white font-medium transition-colors">
                                                    Back
                                                </button>
                                                <button
                                                    onClick={handleCalculate}
                                                    disabled={!area}
                                                    className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:from-blue-500 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
                                                >
                                                    <Calculator size={20} />
                                                    Calculate Estimate
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    // Results View
                                    <div className="animate-fadeIn h-full flex flex-col">
                                        <div className="flex justify-between items-center mb-8">
                                            <h2 className="text-2xl font-bold text-white">Estimated Budget</h2>
                                            <button
                                                onClick={handleReset}
                                                className="flex items-center gap-2 text-blue-400 hover:text-white px-4 py-2 rounded-lg transition-colors hover:bg-white/5"
                                            >
                                                <RefreshCw size={16} />
                                                Recalculate
                                            </button>
                                        </div>

                                        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl mb-8 flex gap-8 text-sm">
                                            <div>
                                                <span className="block text-blue-200/60 mb-1">Area</span>
                                                <span className="font-bold text-blue-100 text-lg">{area} sq ft</span>
                                            </div>
                                            <div>
                                                <span className="block text-blue-200/60 mb-1">Type</span>
                                                <span className="font-bold text-blue-100 text-lg capitalize">{space} Fresh Painting</span>
                                            </div>
                                        </div>

                                        <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-grow">
                                            {products.map((product, index) => {
                                                const cost = calculateCost(product.min, product.max);
                                                return (
                                                    <div key={index} className="bg-slate-800/50 border border-white/5 p-5 rounded-2xl hover:border-blue-500/30 transition-all flex justify-between items-center group">
                                                        <div>
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <h3 className="font-bold text-white text-lg group-hover:text-blue-400 transition-colors">{product.name}</h3>
                                                                <span className="text-[10px] px-2 py-0.5 bg-slate-700 text-slate-300 rounded-full uppercase tracking-wide font-bold">{product.category}</span>
                                                            </div>
                                                            <p className="text-xs text-slate-400">Rate: ₹{product.min} - ₹{product.max} / sq ft</p>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-xl font-bold text-blue-400">₹{cost.min} - ₹{cost.max}</p>
                                                            <p className="text-[10px] text-slate-500">*Approximate cost</p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <div className="mt-8 pt-6 border-t border-white/10">
                                            <p className="text-xs text-slate-500 mb-4 text-center">
                                                *Note: This is an approximate estimate. Final cost may vary based on surface conditions and specific requirements.
                                            </p>
                                            <button className="w-full py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 shadow-lg">
                                                Get Exact Quote <ArrowRight size={20} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaintCalculator;
