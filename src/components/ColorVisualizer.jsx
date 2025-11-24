import React, { useState } from 'react';
import { motion } from 'framer-motion';

const colors = [
    { name: "Classic White", hex: "#f8f9fa" },
    { name: "Warm Beige", hex: "#f5f5dc" },
    { name: "Sky Blue", hex: "#87ceeb" },
    { name: "Mint Green", hex: "#98fb98" },
    { name: "Soft Pink", hex: "#ffb6c1" },
    { name: "Modern Grey", hex: "#a9a9a9" },
    { name: "Royal Blue", hex: "#4169e1" },
    { name: "Sunset Orange", hex: "#ffa07a" }
];

const ColorVisualizer = () => {
    const [selectedColor, setSelectedColor] = useState(colors[0]);

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-3">
                {/* Visualizer Area */}
                <div className="md:col-span-2 relative h-[400px] md:h-[500px] bg-slate-100">
                    {/* Base Image (Living Room) */}
                    <img
                        src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop"
                        alt="Room"
                        className="w-full h-full object-cover"
                    />

                    {/* Color Overlay (Simulated Wall) */}
                    {/* Note: In a real app, this would use an SVG mask or canvas for precise wall coloring. 
              Here we use a simple blend mode overlay for demonstration. */}
                    <div
                        className="absolute inset-0 mix-blend-multiply transition-colors duration-500"
                        style={{ backgroundColor: selectedColor.hex }}
                    />

                    <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
                        <span className="text-sm font-bold text-slate-900">Current Color: </span>
                        <span className="text-sm text-slate-600">{selectedColor.name}</span>
                    </div>
                </div>

                {/* Controls */}
                <div className="p-8 bg-slate-50 border-l border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">Choose a Color</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {colors.map((color) => (
                            <button
                                key={color.name}
                                onClick={() => setSelectedColor(color)}
                                className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${selectedColor.name === color.name
                                        ? 'border-blue-500 bg-white shadow-md'
                                        : 'border-transparent hover:bg-white hover:shadow-sm'
                                    }`}
                            >
                                <div
                                    className="w-8 h-8 rounded-full border border-slate-200 shadow-sm"
                                    style={{ backgroundColor: color.hex }}
                                />
                                <span className="text-sm font-medium text-slate-700">{color.name}</span>
                            </button>
                        ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-slate-200">
                        <h4 className="font-bold text-slate-900 mb-2">Need Expert Advice?</h4>
                        <p className="text-sm text-slate-600 mb-4">
                            Our color consultants can help you find the perfect palette for your home.
                        </p>
                        <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors">
                            Book Consultation
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ColorVisualizer;
