import React from 'react';
import { NAV_LINKS } from '../constants';
import type { NavView } from '../types';

interface NavbarProps {
    currentView: NavView;
    setCurrentView: (view: NavView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView }) => {
    return (
        <header className="fixed top-0 left-0 right-0 z-40">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center bg-black/30 backdrop-blur-lg border-b border-green-400/20 shadow-lg shadow-green-500/5 rounded-b-xl">
                <div className="text-2xl font-bold tracking-widest text-green-400">
                    <span className="text-white">LEGO</span>FEST
                </div>
                <ul className="flex items-center space-x-8">
                    {NAV_LINKS.map((link) => (
                        <li key={link.view}>
                            <button
                                onClick={() => setCurrentView(link.view)}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 relative overflow-hidden group ${
                                    currentView === link.view
                                        ? 'text-green-400'
                                        : 'text-white hover:text-green-300'
                                }`}
                            >
                                <span className="relative z-10">{link.name}</span>
                                {currentView === link.view && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-400 transform scale-x-100 transition-transform duration-300"></span>
                                )}
                                 <span className="absolute inset-0 bg-green-400/20 rounded-md transform scale-0 group-hover:scale-100 transition-transform duration-300 ease-out"></span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};

export default Navbar;
