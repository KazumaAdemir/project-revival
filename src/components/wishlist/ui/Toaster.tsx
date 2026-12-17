import { Toaster as SonnerToaster } from 'sonner';
import type { FC } from 'react';

interface ToasterProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
  theme?: 'light' | 'dark' | 'system';
  className?: string | undefined;
}

const ToasterComponent: FC<ToasterProps> = ({ 
  position = 'bottom-right', 
  theme = 'system', 
  className = '' 
}) => {
  return <SonnerToaster position={position} theme={theme} className={className} />;
};

export { ToasterComponent as Toaster };