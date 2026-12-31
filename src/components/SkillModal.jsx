import React, { useState, useEffect } from 'react';
import SkillPanel from './SkillPanel';

const SkillModal = ({ isOpen, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
      isOpen ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300 ${
          isOpen ? 'backdrop-fade-in' : ''
        }`}
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className={`relative max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden transition-all duration-300 ${
        isOpen ? 'modal-slide-in' : 'scale-95 translate-y-4'
      }`}>
        <SkillPanel onClose={onClose} />
      </div>
    </div>
  );
};

export default SkillModal;
