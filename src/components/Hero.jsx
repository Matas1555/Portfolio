import React, { useState, useEffect } from 'react'
import DownloadIcon from '../assets/hero/DownloadIcon';
import ButtonBorder from '../assets/hero/ButtonBorder';
import BorderedButton from './BorderedButton';
import SkillModal from './SkillModal';
import SkillPanel from './SkillPanel';
import EducationLine from '../assets/EducationLine';
import useBreakpoint from '../utils/breakpoints';
import { MouseParallax, ScrollParallax } from 'react-just-parallax';

const Hero = () => {
  const breakpoint = useBreakpoint();
  const [isVisible, setIsVisible] = useState(false);
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  const [isStackOpen, setIsStackOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (breakpoint === "desktop") {
      setIsSkillModalOpen(false);
    } else {
      setIsStackOpen(false);
    }
  }, [breakpoint]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = 'https://drive.google.com/file/d/15Vdb3gcIqLlTZo2QB8qjhzEw6I6XOOYP/view?usp=sharing'; 
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenSkillModal = () => {
    if (breakpoint === "desktop") {
      setIsStackOpen(!isStackOpen);
    } else {
      setIsSkillModalOpen(true);
    }
  };

  return (
    <div className="relative flex flex-col w-full xl:min-h-[55rem] h-full m-auto px-6 py-10 md:px-10 lg:p-[4.5rem] items-center bg-background overflow-hidden border-b-1 border-accent" id='home'>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-15">
          <div className="w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-text) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        <p className="absolute left-[1rem] top-[8rem] lg:top-[6rem] text-[6rem] sm:text-[9rem] lg:text-[13rem] xl:text-[16rem] font-bold tracking-wide text-primary/10 leading-none select-none">
          BACKEND
        </p>
      </div>

      <div className={`relative z-10 w-full max-w-7xl mt-20 lg:mt-24 lg:min-h-[36rem] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className={`hidden lg:block absolute top-0 right-0 h-full z-10 transition-all duration-700 ease-out ${
          isStackOpen ? 'w-[40%] translate-x-0' : 'w-[40%] -translate-x-[22%] pointer-events-none'
        }`} aria-hidden={!isStackOpen}>
          <SkillPanel compact onClose={() => setIsStackOpen(false)} />
        </div>

        <div className={`relative z-20 flex flex-col justify-center overflow-hidden rounded-2xl bg-primary text-secondary p-8 md:p-12 min-h-[28rem] lg:min-h-[36rem] transition-all duration-700 ease-out ${
          isStackOpen ? 'lg:w-[58%] lg:-translate-x-2' : 'lg:w-full'
        }`}>
          <div className="absolute right-[-90px] bottom-[-70px] pointer-events-none opacity-75">
            <EducationLine className="w-60 h-44 sm:w-80 lg:w-100" />
          </div>

          <p className="relative body2 text-secondary/80 mb-4 tracking-wider">Matas Asačiovas</p>
          <h1 className="relative text-h1 text-[2.6rem] sm:text-[3.2rem] lg:text-[3.5rem] leading-tight mb-6 text-background">
            I specialize in{" "}
            <span className="text-secondary relative">
              backend
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-secondary/50 to-secondary rounded-full"></span>
            </span>
            {" "}development
          </h1>
          <p className="relative body1 w-full max-w-2xl text-secondary/90 leading-relaxed">
            Hi, I mainly work with PHP and Node.js. I can also work with
            React and frontend when a project needs it.
          </p>

          <div className={`relative flex flex-wrap gap-8 mt-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <BorderedButton background="background" text="text" active={isStackOpen || isSkillModalOpen} onClick={handleOpenSkillModal}>
              <p className="button">Stack</p>
            </BorderedButton>
            <BorderedButton onClick={handleDownload}>
              <div className='flex flex-row gap-2 items-center'>
                <p className="button">CV</p>
                <DownloadIcon />
              </div>
            </BorderedButton>
          </div>
        </div>
      </div>

      <SkillModal isOpen={isSkillModalOpen} onClose={() => setIsSkillModalOpen(false)} />
    </div>
  );
}

export default Hero
