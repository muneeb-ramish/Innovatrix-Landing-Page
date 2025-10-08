
import React from 'react';
import { PROJECTS_DATA } from '../constants';
import ProjectCard from '../components/ProjectCard';

const ProjectsPage: React.FC = () => {
    return (
        <div className="py-16 sm:py-24 animate-fade-in-up">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-brand-blue">Our Work</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Featured Projects & Case Studies
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-400">
                        Explore some of the innovative solutions we've delivered for our clients across various industries.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                    {PROJECTS_DATA.map((project) => (
                        <ProjectCard key={project.name} project={project} />
                    ))}
                </div>
                <div className="mt-16 text-center">
                    <button
                        type="button"
                        className="rounded-md bg-brand-blue px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all duration-300"
                    >
                        View More Projects
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProjectsPage;
