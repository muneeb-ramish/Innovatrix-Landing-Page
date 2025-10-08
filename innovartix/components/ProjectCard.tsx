
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
    project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    const { image, name, description, stack } = project;
    return (
        <article className="flex flex-col items-start justify-between bg-brand-gray rounded-lg shadow-lg overflow-hidden hover:shadow-brand-blue/30 transition-shadow duration-300">
            <div className="w-full">
                <img src={image} alt={name} className="w-full h-48 object-cover" />
            </div>
            <div className="p-6 flex flex-col h-full">
                <h3 className="mt-3 text-lg font-semibold leading-6 text-white">
                    {name}
                </h3>
                <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-400 flex-grow">{description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                    {stack.map((tech) => (
                        <span key={tech} className="inline-flex items-center rounded-md bg-brand-light-gray/50 px-2 py-1 text-xs font-medium text-gray-300 ring-1 ring-inset ring-gray-500/10">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;
