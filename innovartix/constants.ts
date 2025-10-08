
import { NavLink, Solution, Project } from './types';
import DataIcon from './components/icons/DataIcon';
import WebAppIcon from './components/icons/WebAppIcon';
import MobileAppIcon from './components/icons/MobileAppIcon';
import EnterpriseIcon from './components/icons/EnterpriseIcon';

export const NAV_LINKS: NavLink[] = [
    { name: 'Home', path: '/' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
];

export const SOLUTIONS_DATA: Solution[] = [
    {
        icon: DataIcon,
        title: 'Data Analytics Solutions',
        description: 'Transforming complex data into strategic, actionable insights to drive business growth and efficiency.'
    },
    {
        icon: WebAppIcon,
        title: 'Web Application Solutions',
        description: 'Building scalable, high-performance, and secure web platforms tailored to your specific business needs.'
    },
    {
        icon: MobileAppIcon,
        title: 'Mobile Application Solutions',
        description: 'Creating seamless and engaging native and cross-platform mobile apps for iOS and Android.'
    },
    {
        icon: EnterpriseIcon,
        title: 'Enterprise Solutions',
        description: 'Delivering custom enterprise-grade software, integrations, and automation to streamline operations.'
    }
];

export const PROJECTS_DATA: Project[] = [
    {
        image: 'https://picsum.photos/seed/project1/600/400',
        name: 'QuantumLeap Analytics',
        description: 'A cutting-edge data visualization platform that helps financial analysts predict market trends with high accuracy.',
        stack: ['React', 'D3.js', 'Python', 'Flask', 'AWS']
    },
    {
        image: 'https://picsum.photos/seed/project2/600/400',
        name: 'ConnectSphere CRM',
        description: 'A comprehensive CRM solution for B2B companies, featuring lead management and automated sales funnels.',
        stack: ['Vue.js', 'Node.js', 'Express', 'MongoDB', 'GCP']
    },
    {
        image: 'https://picsum.photos/seed/project3/600/400',
        name: 'NomadGo Travel App',
        description: 'A mobile application for travelers to discover hidden gems and plan itineraries on the go.',
        stack: ['React Native', 'Firebase', 'Google Maps API']
    },
    {
        image: 'https://picsum.photos/seed/project4/600/400',
        name: 'MedFlow E-Health',
        description: 'An enterprise-level electronic health record system improving patient data management for hospitals.',
        stack: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL', 'Azure']
    }
];
