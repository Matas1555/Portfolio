import React from 'react'
import BentoBox from './BentoBox'
import UniForum from '../assets/UniForum.png';
import AllTheDles from '../assets/AllTheDles.png';
import RasosBaidares from '../assets/RasosBaidares.jpg';
import TeleFlix from "../assets/TeleFlix.png";
import FirebaseLogo from '../assets/hero/FirebaseLogo';

import ReactLogo from '../assets/hero/ReactLogo';
import TailwindcssLogo from '../assets/hero/TailwindcssLogo';
import Html5Logo from '../assets/hero/Html5Logo';
import Css3Logo from '../assets/hero/Css3Logo';
import JavascriptLogo from '../assets/hero/JavascriptLogo';
import LaravelLogo from '../assets/hero/LaravelLogo';
import ProjectBoxLine from '../assets/ProjectBoxLine';
import ProjectsLine from '../assets/ProjectsLine';

import useBreakpoint from '../utils/breakpoints';


const Projects = () => {
    const breakpoint = useBreakpoint();
    const isCompact = breakpoint === "mobile" || breakpoint === "tablet";

  return (
    <div className='relative flex flex-col overflow-hidden gap-10 justify-center items-center m-auto w-full p-10 py-48 bg-secondary' id='projects'>
        <ProjectsLine className='absolute w-640 h-640 lg:w-440 lg:h-440 z-10'/>
        

        {isCompact ? (
                    <h1 className='text-h1 text-[4rem] md:text-[8rem] tracking-wide text-primary -translate-y-15'>Projects</h1>
               ) : (<></>)}

        <div className='flex flex-col lg:flex-row gap-10 z-20'>
            <BentoBox className="w-[20rem] md:w-[40rem] lg:w-[30rem] lg:h-[41rem] bg-primary" image={<img src={UniForum} className='rounded-xl w-full'/>} href="https://uniforum.fly.dev/"
                logos={<><ReactLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary' />
                        <TailwindcssLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary' />
                        <LaravelLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary' /></>}
                title="UniForum" description="Curently Lithuania does not have any one space where users can interact with each other in a academic setting and rate various parts of university life (universities, programs, lecturers). UniForum fixes that problem. WARNING: the website is hosted using free services, therefore the data that is being processed by the backend is quite slow." />
            <div className='flex flex-col gap-10 lg:w-[42.5rem]'>
            {isCompact ? (<></>) : (<div className='w-120 h-80'>
                    <h1 className='text-h1 text-[11rem] tracking-wide text-primary -translate-y-15'>Projects</h1>
                </div>)}
                
                <div className='flex flex-row gap-10'>
                    {isCompact ? 
                    (<></>) : (<div className='relative flex justify-center items-center w-40 h-114 bg-text -translate-y-40 rounded-2xl overflow-hidden'>
                        <ProjectBoxLine className='absolute w-160 h-160 bottom-[-110px]'/> 
                        <h1 className='text-h1 -rotate-90 text-secondary'>MA</h1>
                    </div>)}
                    
                    <BentoBox className="w-[20rem] md:w-[40rem] lg:w-[30rem] lg:h-[28.5rem] bg-text pb-5 lg:-translate-y-40" image={<img src={AllTheDles} className='rounded-xl w-full'/>} bg_overlay="bg-primary" href="https://all-the-dles.vercel.app/"
                    logos={<><JavascriptLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary'/>
                            <Css3Logo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary'/>
                            <Html5Logo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary' /></>}
                    title="All The Dles" description="Remember Wordle? Turns out there's is a lot of daily games out there, so I created a website where i put all of my favourite ones in one place and customized each game card." />
                </div>
                
            </div>
        </div>
        <div className='flex gap-10 lg:mt-[-10rem] z-20'>
            <div className='flex flex-col justify-center lg:flex-row gap-10'>
                <BentoBox className="w-[20rem] md:w-[40rem] lg:w-[30rem] lg:h-[31rem] bg-text" image={<img src={RasosBaidares} className='rounded-xl w-full'/>} bg_overlay="bg-primary"
                    logos={<><ReactLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary' />
                            <TailwindcssLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary' /></>} href="https://rasosbaidares.lt/"
                    title="Rasos Baidarės" description="A client website for a kayak rental and campsite on the Verknė river, showcasing routes, amenities, prices, and contact details."/>
                <BentoBox className="w-[20rem] md:w-[40rem] lg:w-[42.5rem] bg-primary pb-5" href="https://tele-flix.vercel.app/" image={<img src={TeleFlix} className='rounded-xl w-full'/>}
                    logos={<><JavascriptLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary'/>
                            <ReactLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary'/>
                            <Css3Logo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary' />
                            <FirebaseLogo className='w-5 h-5 lg:w-9 lg:h-9 text-secondary' /></>}
                    title="TeleFlix" description="Teleflix is an idea that me and some of my group mates came up with. Given a server with a lot of space, users can upload movies, or choose existing ones and watch them together inside a chat room simultaneously." />
            </div>
            
        </div>
    </div>
  )
}

export default Projects
