import React from 'react';
import { cn } from '../lib/utils';

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({ 
  children, 
  className, 
  elevated = false,
  ...props 
}) => {
  return (
    <div 
      className={cn(
        elevated ? "glass-panel-elevated" : "glass-panel",
        "rounded-xl overflow-hidden",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
