import React, { createContext, useContext, useState } from 'react';

interface SlideshowContextType {
  isOpen: boolean;
  openSlideshow: () => void;
  closeSlideshow: () => void;
}

const SlideshowContext = createContext<SlideshowContextType | undefined>(undefined);

export const SlideshowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openSlideshow = () => setIsOpen(true);
  const closeSlideshow = () => setIsOpen(false);

  return (
    <SlideshowContext.Provider value={{ isOpen, openSlideshow, closeSlideshow }}>
      {children}
    </SlideshowContext.Provider>
  );
};

export const useSlideshow = () => {
  const context = useContext(SlideshowContext);
  if (!context) {
    throw new Error('useSlideshow must be used within a SlideshowProvider');
  }
  return context;
};
