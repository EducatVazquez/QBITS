import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Code2 } from 'lucide-react';

const Footer = () => {
    const { code } = useLanguage();

    return (
        <footer className="py-8 border-t border-white/10 bg-bg">
            <div className="container mx-auto px-6 text-center">
                <div className="flex items-center justify-center gap-2 text-xl font-bold mb-4">
                    <Code2 className="text-blue-500" />
                    <span className="text-white">QBits</span>
                </div>
                <p className="text-gray-500 text-sm">{code.footer.rights}</p>
            </div>
        </footer>
    );
};

export default Footer;
