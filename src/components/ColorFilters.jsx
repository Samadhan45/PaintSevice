import React from 'react';
import { X } from 'lucide-react';

const ColorFilters = ({ filters, activeFilters, onFilterChange, onClearFilters, isOpen, onClose }) => {
    return (
        <div className={`
            fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out overflow-y-auto
            md:sticky md:top-24 md:transform-none md:w-72 md:shadow-none md:h-[calc(100vh-8rem)] md:block md:bg-transparent md:overflow-y-auto scrollbar-hide
            ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
            <div className="p-6 md:p-0 md:pr-6">
                <div className="flex justify-between items-center mb-8 md:hidden">
                    <h2 className="text-2xl font-bold text-slate-900">Filters</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex justify-between items-center mb-8 hidden md:flex">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        Filters
                    </h2>
                    <button
                        onClick={onClearFilters}
                        className="text-sm text-blue-600 hover:text-blue-700 font-semibold hover:underline"
                    >
                        Reset
                    </button>
                </div>

                {/* Filter Groups */}
                <div className="space-y-10">
                    {/* Color Family */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Color Family</h3>
                        <div className="space-y-3">
                            {filters.families.map(family => (
                                <label key={family} className="flex items-center gap-3 cursor-pointer group">
                                    <div className={`
                                        w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200
                                        ${activeFilters.family.includes(family) ? 'border-blue-600 scale-110' : 'border-slate-200 group-hover:border-blue-400'}
                                    `}>
                                        <div className={`
                                            w-3 h-3 rounded-full transition-all duration-200
                                            ${activeFilters.family.includes(family) ? 'bg-blue-600' : 'bg-transparent'}
                                        `} />
                                    </div>
                                    <input
                                        type="checkbox"
                                        className="hidden"
                                        checked={activeFilters.family.includes(family)}
                                        onChange={() => onFilterChange('family', family)}
                                    />
                                    <span className={`text-sm transition-colors ${activeFilters.family.includes(family) ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-900'}`}>
                                        {family}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Temperature */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Temperature</h3>
                        <div className="space-y-3">
                            {filters.temperatures.map(temp => (
                                <label key={temp} className="flex items-center gap-3 cursor-pointer group">
                                    <div className={`
                                        w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200
                                        ${activeFilters.temperature.includes(temp) ? 'bg-blue-600 border-blue-600' : 'border-slate-200 bg-white group-hover:border-blue-400'}
                                    `}>
                                        {activeFilters.temperature.includes(temp) && <div className="w-2 h-2 bg-white rounded-sm" />}
                                    </div>
                                    <input
                                        type="checkbox"
                                        className="hidden"
                                        checked={activeFilters.temperature.includes(temp)}
                                        onChange={() => onFilterChange('temperature', temp)}
                                    />
                                    <span className={`text-sm transition-colors ${activeFilters.temperature.includes(temp) ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-900'}`}>
                                        {temp}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Room */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Room</h3>
                        <div className="space-y-3">
                            {filters.rooms.map(room => (
                                <label key={room} className="flex items-center gap-3 cursor-pointer group">
                                    <div className={`
                                        w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200
                                        ${activeFilters.room.includes(room) ? 'bg-blue-600 border-blue-600' : 'border-slate-200 bg-white group-hover:border-blue-400'}
                                    `}>
                                        {activeFilters.room.includes(room) && <div className="w-2 h-2 bg-white rounded-sm" />}
                                    </div>
                                    <input
                                        type="checkbox"
                                        className="hidden"
                                        checked={activeFilters.room.includes(room)}
                                        onChange={() => onFilterChange('room', room)}
                                    />
                                    <span className={`text-sm transition-colors ${activeFilters.room.includes(room) ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-900'}`}>
                                        {room}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ColorFilters;
