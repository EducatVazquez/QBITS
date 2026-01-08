import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    const { code } = useLanguage();

    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [message, setMessage] = React.useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        window.location.href = `https://wa.me/595973873626?text=Hola, me llamo ${name} y mi email es ${email}.%0AMensaje: ${message}`;
    }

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
                                        <span>contacts@qbits.studio</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Phone className="w-5 h-5 text-blue-200" />
                                        <span>+595 973 873626</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <MapPin className="w-5 h-5 text-blue-200" />
                                        <span>Shopping Plaza City, Km 8, Ciudad del Este, Paraguay</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Side */}
                        <div className="md:w-3/5 p-10 bg-slate-900/50">
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">{code.contact.name}</label>
                                    <input type="text" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" value={name} onChange={(e) => setName(e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">{code.contact.email}</label>
                                    <input type="email" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" value={email} onChange={(e) => setEmail(e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">{code.contact.message}</label>
                                    <textarea rows="4" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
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
