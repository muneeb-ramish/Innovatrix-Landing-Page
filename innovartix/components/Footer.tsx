
import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import GithubIcon from './icons/GithubIcon';
import LinkedinIcon from './icons/LinkedinIcon';
import TwitterIcon from './icons/TwitterIcon';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-gray border-t border-brand-light-gray/20">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8 xl:col-span-1">
                        <h2 className="text-white text-3xl font-bold">Innovartix</h2>
                        <p className="text-gray-400 text-base">
                            Innovating Tomorrow’s Technology Today.
                        </p>
                        <div className="flex space-x-6">
                           <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors duration-300">
                                <span className="sr-only">LinkedIn</span>
                                <LinkedinIcon className="h-6 w-6" />
                           </a>
                           <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors duration-300">
                                <span className="sr-only">GitHub</span>
                                <GithubIcon className="h-6 w-6" />
                           </a>
                           <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors duration-300">
                                <span className="sr-only">Twitter</span>
                                <TwitterIcon className="h-6 w-6" />
                           </a>
                        </div>
                    </div>
                    <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Navigation</h3>
                                <ul className="mt-4 space-y-4">
                                    {NAV_LINKS.map((link) => (
                                        <li key={link.name}>
                                            <Link to={link.path} className="text-base text-gray-400 hover:text-brand-blue transition-colors duration-300">
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-12 md:mt-0">
                                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Contact</h3>
                                <ul className="mt-4 space-y-4 text-base text-gray-400">
                                    <li>contact@innovartix.com</li>
                                    <li>+1 (555) 123-4567</li>
                                    <li>123 Tech Avenue, Silicon Valley, CA</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-brand-light-gray/20 pt-8">
                    <p className="text-base text-gray-400 xl:text-center">&copy; 2025 Innovartix. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
