import React from "react";
import Image from "next/image";

interface Project {
    title: string;
    description: string;
    tech: string[];
    image: string;
    github: string;
}

export default function Projects() {
    const projects: Project[] = [
        {
            title: "Cozy Pet Cafe",
            description: "A comprehensive pet adoption platform with a screening and categorization system and user-friendly design.",
            tech: ["Next.js", "Tailwind CSS", "Supabase"],
            image: "/cozy pet.png",
            github: "#"
        },

        {
            title: "H-Work",
            description: "Job board system for Tech and UX/UI designer peofessionals with a job filtering mechanism.",
            tech: ["HTML", "CSS", "JavaScript"],
            image: "/hwork.jpeg",
            github: "https://github.com/Nut0911/H-Work.git"
        },

        {
            title: "Lumina",
            description: "A blog featuring articles on mental health and self-develoment, categorized by the user's emotions.",
            tech: ["HTML", "CSS", "JavaScript"],
            image: "/Lumina.png",
            github: "https://github.com/Nut0911/Lumina.git"
        }
    ];

    return (
        <div className="max-w-5xl mx-auto px-6 py-12 md:py-16 bg-slate-50 min-h-screen">
            <div className="mb-10 text-center md:text-left">
                <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
                    Projects I am Proud Of
                </h1>
                <p className="text-slate-600 max-w-xl">
                    A collection of projects i have developed, focusing on solving real-world problems, efficient database structures, and user-friendly interfaces.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <div key={index} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition">

                        <div className="h-48 bg-slate-100 relative overflow-hidden border-b border-slate-100">
                            <Image 
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover hover:scale-105 transition duration-300"/>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{project.title}</h3>
                                <p className="text-slate-600 text-sm mb-4 leading-relaxed">{project.description}</p>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {project.tech.map((t, idx) => (
                                    <span key={idx} className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded font-medium">
                                        {t}
                                    </span>
                                ))}    
                            </div>

                            <a href={project.github} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition inline-flex items-center gap-1">
                                View Source Code On GitHub &rarr;
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}