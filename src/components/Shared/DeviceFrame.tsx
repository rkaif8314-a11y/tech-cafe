import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface DeviceFrameProps {
  children: React.ReactNode;
  enabled?: boolean;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  children,
  enabled = true,
}) => {
  if (!enabled) {
    return (
      <div className="w-full min-h-[calc(100vh-52px)] bg-[#FDFCF7] flex justify-center">
        <div className="w-full max-w-md bg-[#FDFCF7] min-h-screen shadow-md border-x border-[#E8E4D9]">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[calc(100vh-52px)] bg-[#EFECE6] py-6 px-3 flex items-center justify-center">
      {/* Phone Mockup Frame */}
      <div className="relative w-full max-w-[400px] h-[820px] bg-[#2D342E] rounded-[48px] p-3 shadow-[0_25px_60px_-15px_rgba(45,52,46,0.35)] border-[4px] border-[#3D473E] flex flex-col">
        {/* Dynamic Island / Speaker Pill */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#1C221D] rounded-full z-40 flex items-center justify-end px-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#323D33]" />
        </div>

        {/* Screen Container */}
        <div className="relative flex-1 bg-[#FDFCF7] rounded-[38px] overflow-hidden flex flex-col shadow-inner">
          {/* iOS Status Bar */}
          <div className="h-9 bg-transparent px-6 flex items-center justify-between text-[#2D342E] z-30 shrink-0 text-xs font-semibold select-none">
            <span>10:45</span>
            <div className="flex items-center gap-1.5 text-[#2D342E]">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div>

          {/* Child App Screen */}
          <div className="flex-1 overflow-y-auto no-scrollbar relative bg-[#FDFCF7]">
            {children}
          </div>

          {/* Home Indicator Bar */}
          <div className="h-4 bg-transparent flex items-center justify-center shrink-0 z-30 pointer-events-none">
            <div className="w-32 h-1 bg-[#A59E8C] rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
