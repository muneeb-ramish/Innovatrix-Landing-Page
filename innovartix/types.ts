
import React from 'react';

export interface NavLink {
    name: string;
    path: string;
}

export interface Solution {
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    title: string;
    description: string;
}

export interface Project {
    image: string;
    name: string;
    description: string;
    stack: string[];
}
