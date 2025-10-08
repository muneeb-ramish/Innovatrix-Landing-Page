
import React from 'react';
import { Solution } from '../types';

interface SolutionCardProps {
    solution: Solution;
}

const SolutionCard: React.FC<SolutionCardProps> = ({ solution }) => {
    const { icon: Icon, title, description } = solution;
    return (
        <div className="flex flex-col p-6 bg-brand-gray rounded-lg shadow-lg hover:shadow-brand-blue/30 hover:-translate-y-1 transition-all duration-300">
            <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-brand-blue text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
            </div>
            <div className="mt-4 flex-grow">
                <h3 className="text-lg font-medium text-white">{title}</h3>
                <p className="mt-2 text-base text-gray-400">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default SolutionCard;
