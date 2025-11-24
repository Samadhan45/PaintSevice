import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import ColorCard from '../components/ColorCard';
import ColorFilters from '../components/ColorFilters';
import { colorDatabase } from '../data/colorDatabase';

const ColorCatalogue = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
    const [activeFilters, setActiveFilters] = useState({
        family: [],
        temperature: [],
        room: []
    });

    // Extract unique filter options from database
    const filters = useMemo(() => {
        const families = [...new Set(colorDatabase.map(c => c.family))].sort();
        const temperatures = [...new Set(colorDatabase.map(c => c.temperature))].sort();
        const rooms = [...new Set(colorDatabase.flatMap(c => c.rooms))].sort();
        return { families, temperatures, rooms };
    }, []);

    // Filter logic
    const filteredColors = useMemo(() => {
        return colorDatabase.filter(color => {
            const matchesSearch = color.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                color.code.includes(searchTerm);

            const matchesFamily = activeFilters.family.length === 0 || activeFilters.family.includes(color.family);
            const matchesTemp = activeFilters.temperature.length === 0 || activeFilters.temperature.includes(color.temperature);
            const matchesRoom = activeFilters.room.length === 0 || color.rooms.some(r => activeFilters.room.includes(r));

            return matchesSearch && matchesFamily && matchesTemp && matchesRoom;
        });
    }, [searchTerm, activeFilters]);

    const handleFilterChange = (category, value) => {
        setActiveFilters(prev => {
            const current = prev[category];
            const updated = current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value];
            return { ...prev, [category]: updated };
        });
    };

    const handleClearFilters = () => {
        setActiveFilters({ family: [], temperature: [], room: [] });
        setSearchTerm('');
    };

    return (
        <div className="pt-24 min-h-screen bg-slate-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* Hero Header */}
            <div className="relative z-10 text-center mb-12 px-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
                >
                    Explore <span className="text-blue-500">Colors</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
                >
                    Find the perfect shade for your home from our extensive collection of over 2000+ colors.
                </motion.p>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-2xl mx-auto relative group"
                >
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={24} />
                    <input
                        type="text"
                        placeholder="Search by color name or code (e.g., 'Ocean', '9436')"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-16 pr-6 py-5 rounded-full bg-slate-800/50 backdrop-blur-md border border-white/10 text-white placeholder-slate-500 shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-lg"
                    />
                </motion.div>
            </div>

            <div className="container mx-auto px-4 py-8 flex gap-8 max-w-7xl relative z-10">
                {/* Filters Sidebar */}
                <ColorFilters
                    filters={filters}
                    activeFilters={activeFilters}
                    onFilterChange={handleFilterChange}
                    onClearFilters={handleClearFilters}
                    isOpen={isMobileFiltersOpen}
                    onClose={() => setIsMobileFiltersOpen(false)}
                />

                {/* Main Content */}
                <div className="flex-1">
                    {/* Mobile Filter Toggle & Count */}
                    <div className="flex justify-between items-center mb-6">
                        <p className="text-slate-400 font-medium">
                            Showing {filteredColors.length} colors
                        </p>
                        <button
                            className="md:hidden flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-medium"
                            onClick={() => setIsMobileFiltersOpen(true)}
                        >
                            <Filter size={18} />
                            Filters
                        </button>
                    </div>

                    {/* Color Grid */}
                    {filteredColors.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {filteredColors.map(color => (
                                <ColorCard key={color.id} color={color} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-slate-800/50 rounded-2xl border border-white/5">
                            <p className="text-slate-400 text-lg">No colors found matching your criteria.</p>
                            <button
                                onClick={handleClearFilters}
                                className="mt-4 text-blue-400 hover:text-blue-300 font-medium transition-colors"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ColorCatalogue;
