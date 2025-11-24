import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const ContactInfo = () => {
    return (
        <div className="space-y-8">
            {/* Contact Details Cards */}
            <div className="grid gap-6">
                <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700/50 flex items-start gap-4 hover:border-slate-600 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-blue-400">
                            <Phone size={24} />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-white mb-1 text-lg">Phone Number</h3>
                        <p className="text-slate-400 font-medium">9860862087</p>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700/50 flex items-start gap-4 hover:border-slate-600 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 p-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-purple-400">
                            <Mail size={24} />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-white mb-1 text-lg">Email Address</h3>
                        <p className="text-slate-400 font-medium">kadamvilas415@gmail.com</p>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700/50 flex items-start gap-4 hover:border-slate-600 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 p-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-amber-400">
                            <MapPin size={24} />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-white mb-1 text-lg">Our Office</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Anandpark, laneno.2, Thergaonphata,<br />
                            Dangechowk, Pune 411033
                        </p>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700/50 flex items-start gap-4 hover:border-slate-600 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 p-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-green-400">
                            <Clock size={24} />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-white mb-1 text-lg">Business Hours</h3>
                        <p className="text-slate-400">Mon - Sat: 9:00 AM - 8:00 PM</p>
                        <p className="text-slate-400">Sunday: Closed</p>
                    </div>
                </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 shadow-lg border border-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all hover:scale-110">
                    <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 shadow-lg border border-slate-700 hover:bg-pink-600 hover:text-white hover:border-pink-500 transition-all hover:scale-110">
                    <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 shadow-lg border border-slate-700 hover:bg-sky-500 hover:text-white hover:border-sky-400 transition-all hover:scale-110">
                    <Twitter size={20} />
                </a>
            </div>

            {/* Embedded Map */}
            <div className="w-full h-64 bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-700">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.7925577607!2d72.87765591490113!3d19.07609055702588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1625641234567!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(1) invert(1)' }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Google Map"
                ></iframe>
            </div>

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/919860862087"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:scale-110 transition-all z-50 animate-bounce"
            >
                <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
            </a>
        </div>
    );
};

export default ContactInfo;
