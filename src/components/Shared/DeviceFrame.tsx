import React from 'react';

interface DeviceFrameProps {
  children: React.ReactNode;
  enabled?: boolean;
}

/**
 * Responsive app shell.
 * The browser viewport itself is the phone on mobile, so we never render a
 * second fake phone inside it. Desktop gets a normal full-width web layout.
 */
export const DeviceFrame: React.FC<DeviceFrameProps> = ({ children }) => {
  return (
    <div className="w-full min-h-[calc(100vh-52px)] bg-[#FDFCF7]">
      <div className="w-full min-h-[calc(100vh-52px)] overflow-x-hidden">
        {children}
      </div>
    </div>
  );
};
