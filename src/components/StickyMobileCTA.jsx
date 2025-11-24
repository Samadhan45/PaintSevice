import React from 'react';
import { motion } from 'framer-motion';

const StickyMobileCTA = () => {
    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
            className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-lg p-4"
        >
            <a
                href="/contact"
                className="block w-full py-4 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-xl font-bold text-lg transition-all duration-200 active:scale-95 shadow-lg shadow-blue-600/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Get your free painting quote"
            >
                Get Free Quote
            </a>
        </motion.div>
    );
};

export default StickyMobileCTA;
