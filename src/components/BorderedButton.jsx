import React from 'react';
import ButtonBorder from '../assets/hero/ButtonBorder';

const BorderedButton = ({ children, className = '', onClick, background, text = 'background', size = '1', active = false, ...props }) => {
  // Determine scale based on size prop
  const scaleClass = size === '2' ? 'scale-70 origin-center' : '';
  // Adjust border size
  const borderSize = size === '2' ? 'w-16 h-16' : 'w-16 h-16';

  return (
    <div className={`relative inline-block group ${scaleClass}`}>
      {/* Left border */}
      <div className={`absolute top-[-0.45rem] left-[0.16rem] z-0
                      transition-all duration-300 ease-out
                      ${active ? 'opacity-100 scale-100 translate-x-[-1.5rem]' : 'opacity-0 scale-30 translate-x-[2rem] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-[-1.5rem]'}`}>
        <ButtonBorder className={`${borderSize}`} />
      </div>
      {/* Button */}
      <button
        className={`relative z-10 button border-2 cursor-pointer border-text ${active ? 'bg-text text-background' : `${text === 'text' ? 'text-text' : 'text-background'} ${background ? `bg-${background}` : 'bg-text'}`} p-2 px-10 rounded-3xl ${className}`}
        onClick={onClick}
        aria-pressed={active}
        {...props}
      >
        {children}
      </button>
      {/* Right border */}
      <div className={`absolute top-[-0.45rem] right-[0.16rem] z-0
                      transition-all duration-300 ease-out
                      ${active ? 'opacity-100 scale-100 translate-x-[1.5rem]' : 'opacity-0 scale-30 translate-x-[-2rem] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-[1.5rem]'}`}>
        <ButtonBorder className={`${borderSize} rotate-180`} />
      </div>
    </div>
  );
};

export default BorderedButton; 