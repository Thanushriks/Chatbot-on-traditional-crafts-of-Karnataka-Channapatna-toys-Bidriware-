
import React from 'react';

export const ChatbotIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5c-4.41 0-8-3.59-8-7s3.59-7 7-7 7 3.14 7 7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5C22 6.48 17.52 2 12 2zm-1 12.08c0 .55.45 1 1 1s1-.45 1-1v-2.08c0-.55-.45-1-1-1s-1 .45-1 1v2.08zM12 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm8.03 7.55c.44-.63.7-1.41.7-2.25 0-2.42-1.72-4.44-4-4.9V8.5c0-.83-.67-1.5-1.5-1.5S14 7.67 14 8.5v1.02c-2.28.46-4 2.48-4 4.9 0 .84.26 1.62.7 2.25.26.37.18.88-.2 1.14-.38.26-.88.18-1.14-.2C8.75 16.82 8.5 15.96 8.5 15c0-2.73 2.01-4.98 4.5-5.42V8.5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v1.08c2.49.44 4.5 2.69 4.5 5.42 0 .96-.25 1.82-.67 2.59-.26.38-.76.46-1.14.2s-.46-.77-.2-1.14z"/>
  </svg>
);

export const SendIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
    </svg>
);

export const MicIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z"/>
    </svg>
);

export const StopIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 6h12v12H6z"/>
  </svg>
);

export const BackIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
    </svg>
);

export const SoundWaveIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 10V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13 4V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 10V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
