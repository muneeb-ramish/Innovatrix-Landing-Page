
import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
    return (
        <div className="relative isolate overflow-hidden min-h-[calc(100vh-5rem)] flex items-center justify-center">
            {/* Animated background */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-brand-dark bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]">
                 <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-brand-blue/30 opacity-20 blur-[100px]"></div>
            </div>
            
            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center animate-fade-in-up">
                <div className="mx-auto max-w-2xl">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                        Innovartix
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-300">
                        Innovating Tomorrow’s Technology Today.
                    </p>
                    <p className="mt-8 text-md leading-7 text-gray-400">
                        Innovartix is a leading provider of next-generation tech solutions, empowering businesses to thrive in the digital age. We specialize in creating custom software that solves complex challenges and drives measurable results.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Link
                            to="/solutions"
                            className="rounded-md bg-brand-blue px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all duration-300"
                        >
                            Explore Solutions
                        </Link>
                        <Link to="/contact" className="text-sm font-semibold leading-6 text-white hover:text-gray-300 transition-colors duration-300">
                            Contact Us <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
