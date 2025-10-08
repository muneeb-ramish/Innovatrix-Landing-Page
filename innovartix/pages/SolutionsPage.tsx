
import React from 'react';
import { SOLUTIONS_DATA } from '../constants';
import SolutionCard from '../components/SolutionCard';

const SolutionsPage: React.FC = () => {
    return (
        <div className="py-16 sm:py-24 animate-fade-in-up">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-brand-blue">Our Expertise</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Core Technology Solutions
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-400">
                        We provide a comprehensive suite of services designed to accelerate innovation and deliver exceptional value to our clients.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {SOLUTIONS_DATA.map((solution) => (
                            <SolutionCard key={solution.title} solution={solution} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SolutionsPage;
