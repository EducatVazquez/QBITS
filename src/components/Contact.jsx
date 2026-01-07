import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    const { code } = useLanguage();

    return (
        <section id="contact" className="py-24 bg-bg-secondary relative">
            <div className="container mx-auto px-6">
                <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden glass border border-white/10 shadow-2xl">
                    <div className="flex flex-col md:flex-row">

                        {/* Contact Info Side */}
                        <div className="md:w-2/5 bg-gradient-to-br from-blue-600 to-indigo-700 p-10 text-white flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-bold mb-6">{code.contact.title}</h3>
                                <p className="text-blue-100 mb-8 leading-relaxed">
                                    {code.contact.subtitle}
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <Mail className="w-5 h-5 text-blue-200" />
                                        <span>hello@qbits.com</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Phone className="w-5 h-5 text-blue-200" />
                                        <span>+1 (555) 123-4567</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <MapPin className="w-5 h-5 text-blue-200" />
                                        <span>123 Tech Avenue, Silicon Valley</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 flex gap-4">
                                {/* Social circles */}
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">𝕏</div>
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">in</div>
                            </div>
                        </div>

                        {/* Form Side */}
                        <div className="md:w-3/5 p-10 bg-slate-900/50">
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">{code.contact.name}</label>
                                    <input type="text" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">{code.contact.email}</label>
                                    <input type="email" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">{code.contact.message}</label>
                                    <textarea rows="4" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"></textarea>
                                </div>
                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 group">
                                    {code.contact.send}
                                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
