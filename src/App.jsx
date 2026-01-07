import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    return (
        <main className="min-h-screen bg-bg">
            <Navbar />
            <Hero />
            <Services />
            <About />
            <Contact />
            <Footer />
        </main>
    );
}

export default App;
