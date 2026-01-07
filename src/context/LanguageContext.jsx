import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
    en: {
        nav: { home: "Home", services: "Services", about: "About", contact: "Contact", branding: "QBits" },
        hero: {
            title: "Building the Future",
            span: "Bit by Bit",
            subtitle: "QBits delivers premium software solutions using cutting-edge technologies to transform your business. We turn complex problems into elegant code.",
            cta: "Get Started",
            learn: "Learn More"
        },
        services: {
            title: "Our Expertise",
            subtitle: "Comprehensive solutions for the modern digital era.",
            web: { title: "Web Development", desc: "High-performance web applications built with React, Next.js, and modern tools." },
            ai: { title: "AI Integration", desc: "Smart algorithms and LLM integrations to power your business logic." },
            cloud: { title: "Cloud Solutions", desc: "Scalable infrastructure on AWS, Azure, or GCP." },
            mobile: { title: "Mobile Apps", desc: "Native and cross-platform mobile experiences." },
            ui: { title: "UI/UX Design", desc: "Beautiful, intuitive interfaces that users love." },
            cyber: { title: "Cybersecurity", desc: "Protecting your data with enterprise-grade security." }
        },
        about: {
            title: "Why QBits?",
            desc: "We are a team of visionary developers and designers committed to excellence. Our mission is to accelerate the world's transition to digital superiority.",
            stat1: "Projects Delivered",
            stat2: "Years Experience",
            stat3: "Happy Clients"
        },
        contact: {
            title: "Ready to Start?",
            subtitle: "Let's discuss your next big project.",
            name: "Name",
            email: "Email",
            message: "Message",
            send: "Send Message"
        },
        footer: {
            rights: "© 2024 QBits Inc. All rights reserved."
        }
    },
    es: {
        nav: { home: "Inicio", services: "Servicios", about: "Nosotros", contact: "Contacto", branding: "QBits" },
        hero: {
            title: "Construyendo el Futuro",
            span: "Bit a Bit",
            subtitle: "QBits ofrece soluciones de software premium utilizando tecnologías de vanguardia para transformar su negocio. Convertimos problemas complejos en código elegante.",
            cta: "Comenzar",
            learn: "Saber Más"
        },
        services: {
            title: "Nuestra Experiencia",
            subtitle: "Soluciones integrales para la era digital moderna.",
            web: { title: "Desarrollo Web", desc: "Aplicaciones web de alto rendimiento con React, Next.js y herramientas modernas." },
            ai: { title: "Integración de IA", desc: "Algoritmos inteligentes y LLMs para potenciar su lógica de negocio." },
            cloud: { title: "Soluciones en la Nube", desc: "Infraestructura escalable en AWS, Azure o GCP." },
            mobile: { title: "Apps Móviles", desc: "Experiencias móviles nativas y multiplataforma." },
            ui: { title: "Diseño UI/UX", desc: "Interfaces hermosas e intuitivas que encantan a los usuarios." },
            cyber: { title: "Ciberseguridad", desc: "Protegiendo sus datos con seguridad de nivel empresarial." }
        },
        about: {
            title: "¿Por qué QBits?",
            desc: "Somos un equipo de desarrolladores y diseñadores visionarios comprometidos con la excelencia. Nuestra misión es acelerar la transición del mundo hacia la superioridad digital.",
            stat1: "Proyectos Entregados",
            stat2: "Años de Experiencia",
            stat3: "Clientes Felices"
        },
        contact: {
            title: "¿Listo para empezar?",
            subtitle: "Hablemos de su próximo gran proyecto.",
            name: "Nombre",
            email: "Correo",
            message: "Mensaje",
            send: "Enviar Mensaje"
        },
        footer: {
            rights: "© 2024 QBits Inc. Todos los derechos reservados."
        }
    }
};

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState('en');

    const toggleLang = () => {
        setLang(prev => prev === 'en' ? 'es' : 'en');
    };

    const code = translations[lang];

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, code }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
