import React, { useMemo } from 'react';
import { ArrowLeft, CreditCard, ShieldCheck, HelpCircle, ChevronRight, Sparkles, QrCode, GraduationCap, Camera, Mail, UserRound } from 'lucide-react';
import { StudentUser, StudentScreen } from '../../types';

interface StudentProfileScreenProps {
  user: StudentUser;
  onNavigate: (screen: StudentScreen) => void;
  onReverify: () => void;
}

export const StudentProfileScreen: React.FC<StudentProfileScreenProps> = ({ user, onNavigate, onReverify }) => {
  const name = user.name || 'Demo Student';
  const email = user.email || 'Not provided';
  const studentId = user.rollNumber || 'Demo account';
  const hostel = user.hostel || 'Not provided';
  const room = user.roomNumber || 'Not provided';
  const initials = useMemo(() => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'TC', [name]);

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between w-full md:max-w-6xl mx-auto relative font-sans text-[#2D342E] pb-24">
      <div className="px-4 pt-3 pb-3 bg-[#FDFCF7] border-b border-[#E8E4D9] flex items-center justify-between sticky top-0 z-20">
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2 rounded-full hover:bg-[#E8E4D9]/60 text-[#2D342E] transition active:scale-95" aria-label="Back"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-serif font-semibold text-[#4A5D4E] tracking-tight">Student Profile</h1><div className="w-6" />
      </div>
      <div className="p-4 space-y-4">
        <section className="bg-gradient-to-br from-[#2D342E] via-[#354037] to-[#4A5D4E] text-[#FDFCF7] rounded-3xl p-5 shadow-xl border border-[#4A5D4E]/40">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-[#4A5D4E]/50 border border-[#D4A373]/40 flex items-center justify-center text-xl font-serif font-bold text-[#FAEDCD]">{initials}</div>
            <div className="min-w-0">
              <h2 className="font-serif font-semibold text-lg text-white truncate">{name}</h2>
              <p className="text-xs text-[#E8E4D9] font-mono">Demo ID: {studentId}</p>
              <span className="inline-flex items-center gap-1 bg-[#FAEDCD] text-[#2D342E] text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1.5"><GraduationCap className="w-3 h-3" />{user.isVerified ? 'Demo profile' : 'Verification pending'}</span>
            </div>
            <QrCode className="w-9 h-9 text-[#E8E4D9]/60 ml-auto" />
          </div>
          <div className="pt-3 border-t border-[#E8E4D9]/20 grid grid-cols-2 gap-3 text-xs text-[#E8E4D9]">
            <div><span className="text-[10px] uppercase block">Email</span><span className="font-semibold text-white break-all">{email}</span></div>
            <div><span className="text-[10px] uppercase block">Location</span><span className="font-semibold text-white">{hostel}, {room}</span></div>
          </div>
        </section>
        <section className="bg-white rounded-2xl p-4 border border-[#E8E4D9] space-y-3">
          <div className="flex items-center gap-2 text-[#4A5D4E]"><UserRound className="w-4 h-4" /><p className="font-serif font-semibold text-sm">Profile details</p></div>
          <p className="text-xs text-[#8A867A]">This is sample profile data for the portfolio demo. Do not enter real student information.</p>
        </section>
        <section className="bg-white rounded-2xl p-2 border border-[#E8E4D9] divide-y divide-[#E8E4D9]">
          <button onClick={() => onNavigate('history')} className="w-full p-3 flex items-center justify-between text-left hover:bg-[#F9F8F3] rounded-xl"><span className="flex items-center gap-3"><CreditCard className="w-4 h-4" /><span><b className="block text-sm">Your Orders</b><small className="text-xs text-[#8A867A]">View demo order history</small></span></span><ChevronRight className="w-4 h-4" /></button>
          <button onClick={onReverify} className="w-full p-3 flex items-center justify-between text-left hover:bg-[#F9F8F3] rounded-xl"><span className="flex items-center gap-3"><Camera className="w-4 h-4" /><span><b className="block text-sm">Demo ID flow</b><small className="text-xs text-[#8A867A]">Explore the verification screen</small></span></span><ChevronRight className="w-4 h-4" /></button>
          <div className="w-full p-3 flex items-center gap-3 text-left"><HelpCircle className="w-4 h-4" /><span><b className="block text-sm">Portfolio prototype</b><small className="text-xs text-[#8A867A]">Not an official campus service</small></span></div>
        </section>
        <div className="p-4 bg-[#FAEDCD]/40 rounded-2xl border border-[#E8E4D9] text-xs text-[#7D6B40] flex items-center gap-2"><Sparkles className="w-4 h-4" />Synthetic demo profile — no real identity is verified.</div>
      </div>
    </div>
  );
};
