import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-[100] bg-slate-900 flex items-center justify-center">
            <div className="text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6"
                >
                    <h1 className="text-4xl font-bold text-white">
                        <span className="text-blue-500">Jyortirling</span> Painters
                    </h1>
                </motion.div>

                <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden mx-auto">
                    <motion.div
                        className="h-full bg-blue-500"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                    />
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;
