import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Globe, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { code, lang, toggleLang } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'py-6 bg-transparent'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                    <Code2 className="text-blue-500" />
                    {code.nav.branding}
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {['home', 'services', 'about', 'contact'].map((item) => (
                        <a key={item} href={`#${item}`} className="text-gray-300 hover:text-white transition-colors capitalize text-sm font-medium tracking-wide hover:scale-105 transform duration-200">
                            {code.nav[item]}
                        </a>
                    ))}

                    <button
                        onClick={toggleLang}
                        className="flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-white/10 transition-all duration-300 border border-white/10"
                    >
                        <Globe size={18} className="text-blue-400" />
                        <span className="uppercase text-xs font-bold text-white">{lang}</span>
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-white/10"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {['home', 'services', 'about', 'contact'].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item}`}
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-300 hover:text-white py-2 block capitalize"
                                >
                                    {code.nav[item]}
                                </a>
                            ))}
                            <button
                                onClick={() => {
                                    toggleLang();
                                    setIsOpen(false);
                                }}
                                className="flex items-center gap-2 text-white py-2"
                            >
                                <Globe size={18} />
                                <span className="uppercase">{lang}</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
