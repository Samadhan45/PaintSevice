import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-100 dark:bg-slate-900 text-gray-700 dark:text-slate-300 pt-20 pb-10 border-t border-gray-200 dark:border-white/5 relative overflow-hidden transition-colors duration-300">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Info */}
                    <div>
                        <Link to="/" className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">Jyotirling</span> Painters
                        </Link>
                        <p className="text-gray-600 dark:text-slate-400 mb-8 leading-relaxed">
                            Transforming spaces across Pune with color and precision. We bring professional artistry to your home and business with premium eco-friendly paints.
                        </p>
                        <div className="space-y-4">
                            <a href="tel:+919860862087" className="flex items-center gap-3 text-gray-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group">
                                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20 transition-colors">
                                    <Phone size={16} />
                                </div>
                                <span>+91 9860862087</span>
                            </a>
                            <a href="mailto:kadamvilas415@gmail.com" className="flex items-center gap-3 text-gray-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors group">
                                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center group-hover:bg-purple-100 dark:group-hover:bg-purple-500/20 transition-colors">
                                    <Mail size={16} />
                                </div>
                                <span>kadamvilas415@gmail.com</span>
                            </a>
                            <div className="flex items-start gap-3 text-gray-600 dark:text-slate-400">
                                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center mt-1 shrink-0">
                                    <MapPin size={16} />
                                </div>
                                <span>Anandpark, Lane No.2, Thergaon Phata, Dange Chowk, Pune 411033, Maharashtra</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'Our Services', path: '/#services' },
                                { name: 'Project Gallery', path: '/gallery' },
                                { name: 'Color Consultation', path: '/color-consultation' },
                                { name: 'Painting Tips', path: '/blog' },
                                { name: 'Contact Us', path: '/contact' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="flex items-center gap-2 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors group"
                                    >
                                        <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-blue-600 dark:text-blue-400" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Service Areas - Pune Specific */}
                    <div>
                        <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-6">Serving All Pune Areas</h3>
                        <ul className="space-y-3">
                            {[
                                'Kothrud',
                                'Hinjewadi',
                                'Wakad',
                                'Baner',
                                'Aundh',
                                'Viman Nagar',
                                'Kharadi',
                                'Hadapsar',
                                'Magarpatta',
                                'Kondhwa',
                                'Katraj'
                            ].map((area) => (
                                <li key={area} className="flex items-center gap-2 text-gray-600 dark:text-slate-400">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-500/50" />
                                    {area}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-6">Connect With Us</h3>
                        <p className="text-gray-600 dark:text-slate-400 mb-6">
                            Follow us on social media for the latest updates and design inspiration.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://www.facebook.com/jyotirlingpainters"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all hover:-translate-y-1"
                                aria-label="Follow us on Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                            <a
                                href="https://www.instagram.com/jyotirlingpainters"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all hover:-translate-y-1"
                                aria-label="Follow us on Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="https://twitter.com/jyotirlingpainters"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all hover:-translate-y-1"
                                aria-label="Follow us on Twitter"
                            >
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-white/5 pt-8 text-center">
                    <p className="flex items-center justify-center gap-2 text-gray-500 dark:text-slate-500 text-sm">
                        © {new Date().getFullYear()} Jyotirling Painters. Made with <Heart size={14} className="text-red-500 fill-red-500" aria-hidden="true" /> for beautiful spaces in Pune, Maharashtra.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
