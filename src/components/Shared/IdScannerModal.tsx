import React, { useState, useEffect } from 'react';
import { Camera, X, CheckCircle2, ScanLine, Sparkles } from 'lucide-react';

interface IdScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanComplete: (roll: string, name: string) => void;
}

export const IdScannerModal: React.FC<IdScannerModalProps> = ({
  isOpen,
  onClose,
  onScanComplete,
}) => {
  const [scanning, setScanning] = useState(true);
  const [scannedData, setScannedData] = useState<{ roll: string; name: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setScanning(true);
      setScannedData(null);
      const timer = setTimeout(() => {
        setScanning(false);
        const mockStudent = {
          roll: '11940010',
          name: 'Kaif Ali'
        };
        setScannedData(mockStudent);
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D342E]/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-[#2D342E] rounded-3xl overflow-hidden text-[#FDFCF7] shadow-2xl border border-[#3D473E]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#3D473E]">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#D4A373]" />
            <h3 className="font-serif font-semibold text-sm">Scan IIT Bhilai ID Card</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#A59E8C] hover:text-white hover:bg-[#3D473E] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Viewfinder Area */}
        <div className="relative h-64 bg-[#1E241F] flex flex-col items-center justify-center overflow-hidden">
          {/* Holographic ID card container */}
          <div className="relative w-64 h-40 border-2 border-dashed border-[#D4A373]/80 rounded-2xl flex flex-col items-center justify-between p-3.5 bg-[#2D342E]/80 backdrop-blur-md shadow-2xl">
            <div className="w-full flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider text-[#D4A373]">IIT BHILAI CAMPUS PASS</span>
              <span className="text-[9px] text-[#A59E8C] font-mono">STUDENT</span>
            </div>

            {scanning ? (
              <div className="flex flex-col items-center gap-2">
                <ScanLine className="w-10 h-10 text-[#D4A373] animate-pulse" />
                <p className="text-xs text-[#E8E4D9] font-medium">Align Barcode / QR Inside Frame</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1.5 animate-in zoom-in-90 duration-300">
                <CheckCircle2 className="w-9 h-9 text-[#4A5D4E] bg-white rounded-full p-0.5" />
                <p className="text-xs font-bold text-[#E8E4D9]">ID Verified: {scannedData?.roll}</p>
                <p className="text-[11px] text-[#A59E8C]">{scannedData?.name}</p>
              </div>
            )}

            {/* Laser Line Scanning Effect */}
            {scanning && (
              <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4A373] to-transparent shadow-[0_0_8px_#D4A373] animate-bounce top-1/2" />
            )}

            <div className="w-full flex justify-between items-center text-[9px] text-[#A59E8C] border-t border-[#3D473E] pt-1">
              <span>Smart Barcode</span>
              <span>2024-2027</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#2D342E] border-t border-[#3D473E] flex flex-col gap-2.5">
          {scannedData ? (
            <button
              onClick={() => {
                onScanComplete(scannedData.roll, scannedData.name);
                onClose();
              }}
              className="w-full py-3 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold rounded-2xl flex items-center justify-center gap-2 shadow-md transition"
            >
              <Sparkles className="w-4 h-4 text-[#D4A373]" />
              Use Verified ID ({scannedData.roll})
            </button>
          ) : (
            <div className="text-center text-xs text-[#A59E8C] py-1 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4A373] animate-ping" />
              Scanning for campus student card barcode...
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full py-2 text-xs font-semibold text-[#A59E8C] hover:text-white"
          >
            Cancel & Enter Manually
          </button>
        </div>
      </div>
    </div>
  );
};
