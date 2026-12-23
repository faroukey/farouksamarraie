import { education, jobs, project, skills, summary } from './resume';

export default function ResumePage() {
    return (
        <div className="min-h-screen py-24 px-6 bg-white dark:bg-black">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-20 animate-fade-in-up">
                    <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-8 text-black dark:text-white">
                        FAROUK SAMARRAIE
                    </h1>
                    <p className="text-xl font-light text-black/70 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Technical Business Analyst
                    </p>

                    {/* Contact Information */}
                    <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-sm text-black/60 dark:text-gray-400">
                        <span>Vancouver, BC</span>
                        <a href="mailto:faroukalsajee@gmail.com" className="hover:opacity-70 transition-opacity">
                            faroukalsajee@gmail.com
                        </a>
                        <a href="https://www.linkedin.com/in/faroukalsajee/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                            LinkedIn
                        </a>
                        <a href="https://github.com/faroukey" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                            GitHub
                        </a>
                    </div>
                </div>

                {/* Resume Content */}
                <div className="space-y-16">
                    <section className="animate-fade-in-up" style={{ animationDelay: '0s' }}>
                        <h2 className="text-3xl font-light mb-8 tracking-tight text-black dark:text-white">Summary</h2>
                        <p className="text-lg font-light leading-relaxed text-black/70 dark:text-gray-300">{summary}</p>
                    </section>

                    <section className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <h2 className="text-3xl font-light mb-8 tracking-tight text-black dark:text-white">Experience</h2>
                        <div className="space-y-12">
                            {jobs.map((job) => (
                            <div key={job.employer} className="border-l-4 border-black dark:border-white pl-8">
                                <h3 className="text-xl font-normal mb-2 text-black dark:text-white">{job.title} - {job.employer}</h3>
                                <p className="text-sm text-black/60 dark:text-gray-400">{job.detail}</p>
                                <ul className="mt-4 space-y-2 list-disc pl-5 font-light text-black/70 dark:text-gray-300">
                                    {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                                </ul>
                            </div>
                            ))}
                        </div>
                    </section>

                    <section className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <h2 className="text-3xl font-light mb-8 tracking-tight text-black dark:text-white">Project</h2>
                            <div className="border-l-4 border-black dark:border-white pl-8">
                                <h3 className="text-xl font-normal mb-2 text-black dark:text-white"><a href="https://rhythmi.ai" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">{project.title}</a></h3>
                                <p className="text-sm text-black/60 dark:text-gray-400">{project.detail}</p>
                                <ul className="mt-4 space-y-2 list-disc pl-5 font-light text-black/70 dark:text-gray-300">
                                    {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                                </ul>
                            </div>
                    </section>

                    <section className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <h2 className="text-3xl font-light mb-8 tracking-tight text-black dark:text-white">Skills</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {skills.map((skill) => (
                                <div key={skill.title}>
                                    <h3 className="text-xl font-normal mb-4 text-black dark:text-white">{skill.title}</h3>
                                    <p className="text-black/60 dark:text-gray-400 font-light">{skill.items}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <h2 className="text-3xl font-light mb-8 tracking-tight text-black dark:text-white">Education &amp; Certifications</h2>
                        <div className="space-y-8">
                            {education.map((item) => (
                            <div key={item.title} className="border-l-4 border-black dark:border-white pl-8">
                                <h3 className="text-xl font-normal mb-2 text-black dark:text-white">{item.title}</h3>
                                <p className="text-sm text-black/60 dark:text-gray-400">{item.detail}</p>
                            </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-20 animate-fade-in-up">
                    <p className="text-lg font-light text-black/70 dark:text-gray-300 mb-8">
                        Interested in working together? Let&apos;s discuss how I can help your team.
                    </p>
                    <a href="/contact/" className="btn btn-primary hover-lift">
                        Get In Touch
                    </a>
                </div>
            </div>
        </div>
    )
}
