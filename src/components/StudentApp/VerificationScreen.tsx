import React, { useState } from 'react';
import { ArrowLeft, Mail, Scan, ShieldCheck, GraduationCap, Building2 } from 'lucide-react';
import { IdScannerModal } from '../Shared/IdScannerModal';
import { verifyStudent } from '../../lib/supabaseRest';

interface VerificationScreenProps {
  onVerified: (roll: string) => void;
  onBack?: () => void;
}

export const VerificationScreen: React.FC<VerificationScreenProps> = ({ onVerified, onBack }) => {
  const [rollNumber, setRollNumber] = useState('11940010');
  const [showScanner, setShowScanner] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleVerify = async (value = rollNumber) => {
    const roll = value.trim();
    if (!roll) {
      setErrorMessage('Please enter your IIT Bhilai Roll Number or Staff ID');
      return;
    }

    setErrorMessage('');
    setIsVerifying(true);

    try {
      const student = await verifyStudent(roll);
      if (!student) {
        setErrorMessage('This campus ID is not registered yet. Please contact the Tech Cafe administrator.');
        return;
      }
      onVerified(student.rollNumber);
    } catch (error) {
      console.error('Campus verification failed:', error);
      setErrorMessage('Verification service is temporarily unavailable. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between p-4 sm:p-6 text-[#2D342E] max-w-md mx-auto relative font-sans">
      <div className="flex items-center gap-3 pt-2 pb-4">
        {onBack && (
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-[#E8E4D9]/60 text-[#2D342E] transition active:scale-95" aria-label="Go back">
            <ArrowLeft className="w-6 h-6 text-[#2D342E]" />
          </button>
        )}
        <h1 className="text-xl sm:text-2xl font-serif font-semibold text-[#4A5D4E] tracking-tight flex-1 text-center pr-6">
          IIT Bhilai Tech Cafe
        </h1>
      </div>

      <div className="flex-1 flex flex-col items-center">
        <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-b from-[#F5F2EA] via-[#EFECE6] to-[#E8E4D9] p-4 shadow-xs border border-[#E8E4D9] mb-6 flex flex-col items-center justify-center min-h-[170px]">
          <div className="relative w-full flex items-center justify-center py-2">
            <div className="relative flex items-center justify-center">
              <div className="w-20 h-20 bg-gradient-to-tr from-[#4A5D4E] to-[#697E6E] rounded-2xl rotate-12 shadow-md flex items-center justify-center text-white border border-[#E8E4D9]">
                <Building2 className="w-10 h-10 -rotate-12 text-[#FDFCF7]" />
              </div>
              <div className="absolute -left-8 -bottom-1 bg-[#FDFCF7] px-3 py-1.5 rounded-xl shadow-xs border border-[#E8E4D9] flex items-center gap-1.5 text-xs font-semibold text-[#2D342E] -rotate-6">
                <span className="w-2.5 h-2.5 rounded-full bg-[#4A5D4E]" />
                <span>IITBHI Library</span>
              </div>
              <div className="absolute -right-6 -top-2 bg-[#2D342E] text-[#D4A373] px-3 py-1 rounded-xl shadow-md flex items-center gap-1 text-[11px] font-semibold rotate-6 border border-[#3D473E]">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student Pass</span>
              </div>
            </div>
          </div>
          <div className="mt-3 text-center">
            <span className="text-[10px] font-semibold tracking-widest uppercase text-[#7D6B40] bg-[#FAEDCD] px-2.5 py-0.5 rounded-full border border-[#E8E4D9] shadow-2xs">
              CAMPUS HUB ID VERIFICATION
            </span>
          </div>
        </div>

        <div className="text-center px-2 mb-6">
          <h2 className="text-2xl font-serif font-semibold text-[#2D342E] mb-2">Verify Your Campus Identity</h2>
          <p className="text-xs sm:text-sm text-[#8A867A] leading-relaxed max-w-xs mx-auto">
            Enter your registered IIT Bhilai campus roll number to unlock student ordering and campus delivery.
          </p>
        </div>

        <div className="w-full bg-[#FFFFFF] rounded-2xl p-4 sm:p-5 shadow-xs border border-[#E8E4D9]">
          <button
            onClick={() => setShowScanner(true)}
            className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-[#D4A373]/60 hover:border-[#D4A373] bg-[#FAEDCD]/20 hover:bg-[#FAEDCD]/40 flex items-center justify-center gap-2.5 text-[#2D342E] transition group mb-4"
          >
            <div className="w-7 h-7 rounded-lg bg-[#FAEDCD] text-[#7D6B40] flex items-center justify-center">
              <Scan className="w-4 h-4" />
            </div>
            <span className="text-sm font-semibold">Scan ID Card</span>
          </button>

          <p className="text-[11px] font-semibold text-[#A59E8C] text-center uppercase tracking-wider mb-2.5">Enter Campus ID</p>

          <div className="mb-4">
            <label className="block text-xs font-semibold text-[#2D342E] mb-1">Roll Number / Staff ID</label>
            <input
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') void handleVerify(); }}
              placeholder="e.g. 11940010"
              className="w-full px-3.5 py-3 rounded-xl bg-[#F9F8F3] border border-[#E8E4D9] text-[#2D342E] text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#4A5D4E]/20 focus:border-[#4A5D4E] transition placeholder:text-[#A59E8C]"
            />
            {errorMessage && <p className="text-xs text-red-600 mt-1 font-medium">{errorMessage}</p>}
          </div>

          <button
            onClick={() => void handleVerify()}
            disabled={isVerifying}
            className="w-full py-3.5 bg-[#4A5D4E] hover:bg-[#3A4D3E] active:bg-[#2D342E] text-white font-semibold text-sm sm:text-base rounded-xl shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.99]"
          >
            {isVerifying ? (
              <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Checking Campus Registry...</span></>
            ) : <span>Verify Campus ID</span>}
          </button>
        </div>
      </div>

      <div className="pt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#8A867A] text-center">
        <ShieldCheck className="w-3.5 h-3.5 text-[#4A5D4E]" />
        <span>Campus ordering portal • Verification is checked against the Tech Cafe registry</span>
      </div>

      <IdScannerModal
        isOpen={showScanner}
        onClose={() => setShowScanner(false)}
        onScanComplete={(scannedRoll) => {
          setRollNumber(scannedRoll);
          setShowScanner(false);
          void handleVerify(scannedRoll);
        }}
      />
    </div>
  );
};
