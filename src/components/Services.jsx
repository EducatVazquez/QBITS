import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Layout, BrainCircuit, Cloud, Smartphone, Palette, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
    const { code } = useLanguage();

    const icons = {
        web: <Layout className="w-8 h-8 text-blue-400" />,
        ai: <BrainCircuit className="w-8 h-8 text-purple-400" />,
        cloud: <Cloud className="w-8 h-8 text-sky-400" />,
        mobile: <Smartphone className="w-8 h-8 text-indigo-400" />,
        ui: <Palette className="w-8 h-8 text-pink-400" />,
        cyber: <Shield className="w-8 h-8 text-teal-400" />
    };

    const services = Object.keys(code.services).filter(key => key !== 'title' && key !== 'subtitle');

    return (
        <section id="services" className="py-24 bg-bg-secondary relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        {code.services.title}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-2xl mx-auto"
                    >
                        {code.services.subtitle}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((key, index) => (
                        <motion.div
                            key={key}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="glass-card p-8 rounded-2xl group cursor-pointer"
                        >
                            <div className="bg-white/5 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10 group-hover:ring-blue-500/50">
                                {icons[key]}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                                {code.services[key].title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {code.services[key].desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
