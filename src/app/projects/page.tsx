import React from 'react';
import { projects } from './projects';

export default function ProjectsPage() {
    return (
        <div className="min-h-screen py-24 px-6 bg-white dark:bg-black">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-20 animate-fade-in-up">
                    <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-8 text-black dark:text-white">
                        Projects
                    </h1>
                    <p className="text-xl font-light text-black/70 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Product work where I owned the roadmap, requirements and analysis,
                        plus software I have built.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-8 md:[&>*:first-child]:col-span-2">
                    {projects.map((repo, index) => (
                        <div
                            key={repo.url}
                            className="group animate-fade-in-up hover-lift"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="border border-black/10 dark:border-white/20 p-8 h-full flex flex-col bg-white dark:bg-neutral-900">
                                <div className="flex-1">
                                    <h3 className="text-xl font-normal mb-4 group-hover:opacity-70 transition-opacity text-black dark:text-white">
                                        {repo.name}
                                    </h3>
                                    <p className="text-black/60 dark:text-gray-400 font-light mb-6 leading-relaxed flex-1">
                                        {repo.description}
                                    </p>

                                    {repo.topics.length > 0 && (
                                        <div className="mb-6">
                                            <div className="flex flex-wrap gap-2">
                                                {repo.topics.slice(0, 4).map((topic) => (
                                                    <span
                                                        key={topic}
                                                        className="text-xs font-light px-3 py-1 border border-black/20 dark:border-white/20 text-black/60 dark:text-gray-400"
                                                    >
                                                        {topic}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-black/10 dark:border-white/20">
                                    <div className="flex items-center space-x-4 text-sm text-black/50 dark:text-gray-400">
                                        {repo.label && (
                                            <span className="font-light">{repo.label}</span>
                                        )}
                                    </div>
                                    <a
                                        href={repo.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-light hover:opacity-70 transition-opacity text-black dark:text-white"
                                    >
                                        View →
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="text-center mt-20 animate-fade-in-up">
                    <p className="text-lg font-light text-black/70 dark:text-gray-300 mb-8">
                        Interested in seeing more of my work or collaborating on a project?
                    </p>
                    <a
                        href="https://github.com/farouksamarraie"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary hover-lift"
                    >
                        View GitHub Profile
                    </a>
                </div>
            </div>
        </div>
    );
}
