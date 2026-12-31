import React from 'react'
import FloatingSection from './FloatingSection'
import BasketIcon from '../assets/experience/BacketIcon';
import WebIcon from '../assets/experience/WebIcon';
import MobileIcon from '../assets/experience/MobileIcon';
import WebDesignIcon from '../assets/experience/WebDesignIcon';
import ServerIcon from '../assets/experience/ServerIcon';
import AutomationIcon from '../assets/experience/AutomationIcon';
import ApiIcon from '../assets/experience/ApiIcon';

const JobCard = ({ icon, children }) => (
  <div className="flex items-start gap-4 bg-primary/15 rounded-xl p-4 min-h-[110px] shadow-sm">
    <div className="flex-shrink-0 hidden sm:flex w-20 h-20 items-center justify-center">
      {icon}
    </div>
    <div className="body2">{children}</div>
  </div>
);

const JobHeader = ({ company, dates, role }) => (
  <>
    <div className="flex flex-col md:flex-row mb-2 items-start md:items-end">
      <div className="flex items-center gap-2">
        <h2 className="text-h2">{company}</h2>
      </div>
      <div className="body3 md:mb-2 md:ml-4 ">{dates}</div>
    </div>
    <div className="text-2xl md:text-3xl font-thin tracking-wide text-primary mb-6">{role}</div>
  </>
);

const JobDivider = () => (
  <div className="flex justify-center py-2" aria-hidden="true">
    <div className="h-[2px] w-28 sm:w-36 rounded-full bg-primary/60" />
  </div>
);

const Experience = () => {
  return (
    <FloatingSection slant='right' className='mt-[-21rem] md:mt-[-16rem] lg:mt-[-21rem] xl:mt-[-26rem] mb-[-1rem]' height="h-[132rem] sm:h-[104em] lg:h-[86em]" paddingTop="pt-[6rem] sm:pt-[8rem] lg:pt-[12rem]">
        <section className="py-12 px-4">
    <div className="max-w-6xl mx-auto flex flex-col gap-10">
      <div>
        <JobHeader company="DotCon" dates="Sep 2025 - Present" role="Backend Programmer" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <JobCard icon={<ServerIcon className="w-16 h-16"/>}>
            Maintain and oversee existing backend infrastructure and services.
          </JobCard>
          <JobCard icon={<AutomationIcon className="w-16 h-16"/>}>
            Designed, developed, and continue to manage a Node.js-based browser automation system.
          </JobCard>
          <div className="md:col-span-2">
            <JobCard icon={<ApiIcon className="w-16 h-16"/>}>
            Developed and maintain algorithms and APIs powering client-facing solutions for competitor product analysis, stock recommendations, and invoicing.
            </JobCard>
          </div>
        </div>
      </div>
      <JobDivider />
      <div>
        <JobHeader company="Tiny solutions" dates="Dec 2023 - May 2025" role="Web Application Programmer" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <JobCard icon={<BasketIcon className="w-16 h-16"/>}>
            Engineered and optimized company e-commerce websites end-to-end, writing PHP for core backend functionality and extending WordPress via plugins and code (e.g., www.betonasplius.lt).
          </JobCard>
          <JobCard icon={<MobileIcon className="w-16 h-16"/>}>
            Built and shipped multiple cross-platform mobile applications, including development, testing, feature implementation, and deployment (e.g., Ecocrete Smart built with React Native, other with Java).
          </JobCard>
          <JobCard icon={<WebIcon className="w-16 h-16"/>}>
            Developed the backend for the company's internal web application using PHP and JavaScript.
          </JobCard>
          <JobCard icon={<WebDesignIcon className="w-16 h-16"/>}>
            Contributed to the UI redesign and implementation of an existing web application.
          </JobCard>
        </div>
      </div>
    </div>
  </section>
    </FloatingSection>
  )
}

export default Experience
