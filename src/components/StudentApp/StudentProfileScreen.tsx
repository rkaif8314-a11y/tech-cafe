import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  HelpCircle,
  ChevronRight,
  Sparkles,
  QrCode,
  GraduationCap,
  Camera,
  Mail,
  UserRound,
} from 'lucide-react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import { StudentUser, StudentScreen } from '../../types';

interface StudentProfileScreenProps {
  user: StudentUser;
  onNavigate: (screen: StudentScreen) => void;
  onReverify: () => void;
}

type FirebaseProfile = {
  name?: string;
  email?: string;
  studentId?: string;
  program?: string;
  discipline?: string;
  phone?: string;
  hostel?: string;
  roomNumber?: string;
  role?: string;
  idScan?: {
    roll?: string;
    name?: string;
    scannedAt?: unknown;
  };
};

export const StudentProfileScreen: React.FC<StudentProfileScreenProps> = ({
  user: fallbackUser,
  onNavigate,
  onReverify,
}) => {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<FirebaseProfile | null>(null);

  useEffect(() => {
    let active = true;
    return onAuthStateChanged(auth, async (currentUser) => {
      if (!active) return;
      setAuthUser(currentUser);
      if (!currentUser) {
        setProfile(null);
        return;
      }

      try {
        const snapshot = await getDoc(doc(db, 'profiles', currentUser.uid));
        if (active) setProfile(snapshot.exists() ? snapshot.data() as FirebaseProfile : null);
      } catch (error) {
        console.warn('Could not load the signed-in user profile:', error);
      }
    });
  }, []);

  const name = profile?.name?.trim() || authUser?.displayName || fallbackUser.name || 'Tech Cafe User';
  const email = authUser?.email || profile?.email || fallbackUser.email || '';
  const studentId = profile?.studentId?.trim() || profile?.idScan?.roll?.trim() || fallbackUser.rollNumber || 'Not added';
  const hostel = profile?.hostel?.trim() || fallbackUser.hostel || 'Hostel not added';
  const room = profile?.roomNumber?.trim() || fallbackUser.roomNumber || 'Room not added';
  const program = profile?.program || 'Program not added';
  const discipline = profile?.discipline || 'Discipline not added';
  const initials = useMemo(() => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'TC', [name]);

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between w-full md:max-w-6xl mx-auto relative font-sans text-[#2D342E] pb-24">
      <div className="px-4 pt-3 pb-3 bg-[#FDFCF7] border-b border-[#E8E4D9] flex items-center justify-between sticky top-0 z-20">
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2 rounded-full hover:bg-[#E8E4D9]/60 text-[#2D342E] transition active:scale-95" aria-label="Back">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-serif font-semibold text-[#4A5D4E] tracking-tight">Student Profile</h1>
        <div className="w-6" />
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-gradient-to-br from-[#2D342E] via-[#354037] to-[#4A5D4E] text-[#FDFCF7] rounded-3xl p-5 shadow-xl border border-[#4A5D4E]/40 relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-[#D4A373]/15 rounded-full blur-xl pointer-events-none" />

          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-14 h-14 rounded-2xl bg-[#4A5D4E]/50 border border-[#D4A373]/40 flex items-center justify-center text-xl font-serif font-bold text-[#FAEDCD] shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif font-semibold text-lg leading-tight text-white truncate">{name}</h3>
                  <ShieldCheck className="w-4 h-4 text-[#FAEDCD] fill-[#FAEDCD]/20 shrink-0" />
                </div>
                <p className="text-xs text-[#E8E4D9] font-mono mt-0.5">Student ID: {studentId}</p>
                <div className="inline-flex items-center gap-1 bg-[#FAEDCD] text-[#2D342E] text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1.5 shadow-2xs">
                  <GraduationCap className="w-3 h-3 text-[#4A5D4E]" />
                  <span>{profile?.idScan ? 'ID Scanned & Saved' : 'Profile Verified'}</span>
                </div>
              </div>
            </div>
            <QrCode className="w-10 h-10 text-[#E8E4D9]/60 shrink-0" />
          </div>

          <div className="pt-3 border-t border-[#E8E4D9]/20 grid grid-cols-2 gap-3 text-xs text-[#E8E4D9]">
            <div className="min-w-0">
              <span className="text-[10px] text-[#D5CEBF] uppercase tracking-wider block font-semibold">Campus Email</span>
              <span className="font-semibold text-white truncate block">{email || 'Not available'}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#D5CEBF] uppercase tracking-wider block font-semibold">Hostel Room</span>
              <span className="font-semibold text-white">{hostel}, {room}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-xs border border-[#E8E4D9] space-y-3">
          <div className="flex items-center gap-2 text-[#4A5D4E]">
            <UserRound className="w-4 h-4" />
            <p className="font-serif font-semibold text-sm">Your saved details</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#F9F8F3] p-3">
              <p className="text-[#8A867A] mb-1">Name</p><p className="font-semibold">{name}</p>
            </div>
            <div className="rounded-xl bg-[#F9F8F3] p-3">
              <p className="text-[#8A867A] mb-1">Student ID</p><p className="font-semibold">{studentId}</p>
            </div>
            <div className="rounded-xl bg-[#F9F8F3] p-3">
              <p className="text-[#8A867A] mb-1">Program</p><p className="font-semibold">{program}</p>
            </div>
            <div className="rounded-xl bg-[#F9F8F3] p-3">
              <p className="text-[#8A867A] mb-1">Discipline</p><p className="font-semibold">{discipline}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-[#8A867A]">
            <Mail className="w-3.5 h-3.5" />
            <span className="truncate">{email}</span>
          </div>
        </div>

        <div className="bg-[#FFFFFF] rounded-2xl p-2 shadow-xs border border-[#E8E4D9] divide-y divide-[#E8E4D9]">
          <button onClick={() => onNavigate('history')} className="w-full p-3 flex items-center justify-between text-left hover:bg-[#F9F8F3] rounded-xl transition">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FAEDCD] text-[#7D6B40] flex items-center justify-center"><CreditCard className="w-4 h-4" /></div>
              <div><p className="font-serif font-semibold text-sm text-[#2D342E]">Your Orders & Invoices</p><p className="text-xs text-[#8A867A]">View receipts and reorder favourites</p></div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#8A867A]" />
          </button>

          <button onClick={onReverify} className="w-full p-3 flex items-center justify-between text-left hover:bg-[#F9F8F3] rounded-xl transition">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#E8E4D9] text-[#4A5D4E] flex items-center justify-center"><Camera className="w-4 h-4" /></div>
              <div><p className="font-serif font-semibold text-sm text-[#2D342E]">Scan / Re-verify ID</p><p className="text-xs text-[#8A867A]">Use your camera or enter your ID manually</p></div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#8A867A]" />
          </button>

          <button onClick={() => alert('Tech Cafe Support')} className="w-full p-3 flex items-center justify-between text-left hover:bg-[#F9F8F3] rounded-xl transition">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FAEDCD] text-[#4A5D4E] flex items-center justify-center"><HelpCircle className="w-4 h-4" /></div>
              <div><p className="font-serif font-semibold text-sm text-[#2D342E]">Tech Cafe Support</p><p className="text-xs text-[#8A867A]">Kitchen timings, menu feedback & issues</p></div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#8A867A]" />
          </button>
        </div>

        <div className="p-4 bg-[#FAEDCD]/40 rounded-2xl border border-[#E8E4D9] text-xs text-[#7D6B40] space-y-1">
          <p className="font-semibold flex items-center gap-1 text-[#2D342E]"><Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />Kitchen Operating Hours</p>
          <p>• Daytime: 08:30 AM - 10:30 PM</p>
          <p>• Late Night Window: 10:30 PM - 03:00 AM (Hostel Delivery Only)</p>
        </div>
      </div>
    </div>
  );
};
