"use client";

import React from 'react'
import Link from 'next/link'

const results = [
  { value: '60%', label: 'less weekly reporting time, by consolidating five spreadsheets into one Power BI dashboard', where: 'TELUS Digital' },
  { value: '82% → 94%', label: 'rating consistency, by rewriting AI guidelines with quality and operations teams', where: 'TELUS Digital' },
  { value: '35%', label: 'less requirements rework, by mapping current- and future-state processes before development', where: 'iSSi' },
  { value: '120+', label: 'user stories with acceptance criteria, from requirements elicited with 12 stakeholders', where: 'iSSi' },
  { value: '6', label: 'releases led through user acceptance testing, with no critical defects reported after launch', where: 'iSSi' },
  { value: '18% → 27%', label: 'four-week user retention, by using funnel analysis to redesign onboarding', where: 'rhythmi.ai' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-light tracking-tight mb-8 leading-none text-black dark:text-white">
              Farouk<br />
              Samarraie
            </h1>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <p className="text-xl md:text-2xl font-light tracking-wide mb-12 text-black/70 dark:text-gray-300 max-w-3xl mx-auto">
              Technical Business Analyst
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-lg md:text-xl font-light mb-16 text-black/60 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              I elicit requirements, map processes and use SQL, Power BI and Python to support business decisions.
              6+ years across business analysis, software and data.
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/resume" className="btn hover-lift">
                View Resume
              </Link>
              <Link href="/projects" className="btn btn-primary hover-lift">
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 bg-black/5 dark:bg-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight text-black dark:text-white">
                About
              </h2>
              <p className="text-lg font-light leading-relaxed text-black/70 dark:text-gray-300 mb-6">
                I work between stakeholders and delivery teams: gathering requirements, writing user stories,
                mapping current and future processes, and leading user acceptance testing through release.
              </p>
              <p className="text-lg font-light leading-relaxed text-black/70 dark:text-gray-300">
                My background in software development and data analysis means I can query the data, understand the system
                and explain both in plain language.
              </p>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="space-y-6">
                <div className="border-l-4 border-black dark:border-white pl-6">
                  <h3 className="text-xl font-normal mb-2 text-black dark:text-white">Business Analysis</h3>
                  <p className="text-black/60 dark:text-gray-400 font-light">Requirements Elicitation, User Stories, Process Mapping (BPMN), Gap Analysis, UAT</p>
                </div>
                <div className="border-l-4 border-black dark:border-white pl-6">
                  <h3 className="text-xl font-normal mb-2 text-black dark:text-white">Data & Business Intelligence</h3>
                  <p className="text-black/60 dark:text-gray-400 font-light">SQL, Power BI, Excel, Python, Pandas, KPI Reporting</p>
                </div>
                <div className="border-l-4 border-black dark:border-white pl-6">
                  <h3 className="text-xl font-normal mb-2 text-black dark:text-white">Tools & Delivery</h3>
                  <p className="text-black/60 dark:text-gray-400 font-light">Jira, Confluence, Visio, Agile/Scrum, REST APIs, Playwright</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24 px-6 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light mb-16 tracking-tight text-center text-black dark:text-white">
            Selected Results
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((result) => (
              <div key={result.value} className="border border-black/10 dark:border-white/20 p-8 bg-white dark:bg-neutral-900">
                <p className="text-4xl font-light tracking-tight mb-4 text-black dark:text-white">{result.value}</p>
                <p className="font-light leading-relaxed mb-6 text-black/70 dark:text-gray-300">{result.label}</p>
                <p className="text-sm text-black/60 dark:text-gray-400">{result.where}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 bg-black/5 dark:bg-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight text-black dark:text-white">
              Let&apos;s Connect
            </h2>
            <p className="text-xl font-light mb-12 text-black/70 dark:text-gray-300 max-w-2xl mx-auto">
              Looking for an analyst who can work with both the business and the technical team?
              I&apos;d love to hear from you.
            </p>
            <a href="mailto:faroukalsajee@gmail.com" className="btn btn-primary hover-lift">
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
