import React, { useEffect, useState } from 'react';
import { Github, Loader2, Mail, ShieldCheck, GraduationCap, Bike, Store, CheckCircle2 } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import type { Session } from '@supabase/supabase-js';

type Role = 'student' | 'kitchen_admin' | 'delivery_partner';
type Props = { children: React.ReactNode };
type Profile = { role?: 'student' | 'kitchen_admin' | 'delivery_partner' | 'admin'; full_name?: string | null };

const ROLE_OPTIONS: Array<{ id: Role; title: string; description: string; icon: React.ReactNode }> = [
  { id: 'student', title: 'Student', description: 'Browse the menu, order food and track orders.', icon: <GraduationCap className="h-6 w-6" /> },
  { id: 'delivery_partner', title: 'Delivery Partner', description: 'View delivery tasks, earnings and active deliveries.', icon: <Bike className="h-6 w-6" /> },
  { id: 'kitchen_admin', title: 'Kitchen Admin', description: 'Manage orders, menu, inventory and cafe operations.', icon: <Store className="h-6 w-6" /> },
];

export function AuthGate({ children }: Props) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [roleChooserOpen, setRoleChooserOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let mounted = true;
    if (!supabase) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in the deployment environment.');
      setLoading(false);
      return;
    }

    const loadProfile = async (userId: string) => {
      const { data } = await supabase.from('profiles').select('role,full_name').eq('id', userId).maybeSingle();
      const nextProfile: Profile = data ?? { role: 'student' };
      if (mounted) setProfile(nextProfile);
      return nextProfile;
    };

    const openRoleChooser = (nextProfile: Profile | null) => {
      if (!mounted) return;
      const role = nextProfile?.role === 'admin' ? 'kitchen_admin' : nextProfile?.role;
      setSelectedRole(role || null);
      setRoleChooserOpen(true);
    };

    const load = async () => {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(data.session);
      if (data.session?.user) {
        const nextProfile = await loadProfile(data.session.user.id);
        openRoleChooser(nextProfile);
      }
      setLoading(false);
    };

    void load();
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setError('');
      if (nextSession?.user) {
        setLoading(true);
        // Supabase auth callbacks run under an internal lock; defer the profile query.
        setTimeout(async () => {
          if (!mounted) return;
          const nextProfile = await loadProfile(nextSession.user.id);
          openRoleChooser(nextProfile);
          if (mounted) setLoading(false);
        }, 0);
      } else {
        setProfile(null);
        setSelectedRole(null);
        setRoleChooserOpen(false);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { data: { full_name: name.trim() } },
        });
        if (authError) throw authError;
        if (!data.session) setMessage('Account created. Check your email to verify your account, then sign in.');
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Authentication failed.');
    } finally { setBusy(false); }
  };

  const oauth = async (provider: 'google' | 'github') => {
    if (!supabase) return;
    setBusy(true); setError('');
    const { error: authError } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: window.location.origin } });
    if (authError) { setError(authError.message); setBusy(false); }
  };

  const resetPassword = async () => {
    if (!supabase || !email.trim()) { setError('Enter your email address first.'); return; }
    setBusy(true); setError('');
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/` });
    setBusy(false);
    if (resetError) setError(resetError.message); else setMessage('Password reset email sent.');
  };

  const chooseRole = (role: Role) => {
    const allowedRole: Role | null = profile?.role === 'admin' ? 'kitchen_admin' : profile?.role || null;
    if (allowedRole && role !== allowedRole) {
      setError(`This account is registered for the ${ROLE_OPTIONS.find((item) => item.id === allowedRole)?.title || allowedRole} portal.`);
      return;
    }
    setSelectedRole(role);
    setRoleChooserOpen(false);
    setError('');
  };

  if (loading) return <div className="min-h-screen grid place-items-center bg-stone-950 text-white" role="status" aria-label="Loading Tech Cafe"><Loader2 className="animate-spin" /></div>;
  if (session && roleChooserOpen) {
    const allowedRole: Role | null = profile?.role === 'admin' ? 'kitchen_admin' : profile?.role || null;
    return (
      <main className="min-h-screen bg-stone-950 text-white flex items-center justify-center p-5">
        <section className="w-full max-w-2xl rounded-3xl bg-white text-stone-900 p-6 sm:p-8 shadow-2xl" aria-labelledby="role-title">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 inline-flex rounded-2xl bg-orange-500 p-3 text-white"><ShieldCheck /></div>
            <h1 id="role-title" className="text-2xl sm:text-3xl font-black tracking-tight">Choose your Tech Cafe portal</h1>
            <p className="mt-2 text-sm text-stone-500">Select where you want to continue. Your account permissions still control which portal you can access.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {ROLE_OPTIONS.map((option) => {
              const isAllowed = !allowedRole || option.id === allowedRole;
              const isSelected = selectedRole === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={!isAllowed}
                  onClick={() => chooseRole(option.id)}
                  className={`relative rounded-2xl border p-4 text-left transition ${isSelected ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-200' : isAllowed ? 'border-stone-200 hover:border-orange-300 hover:bg-stone-50' : 'cursor-not-allowed border-stone-100 bg-stone-50 opacity-45'}`}
                >
                  {isSelected && <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-orange-500" />}
                  <div className={`mb-4 inline-flex rounded-xl p-3 ${isAllowed ? 'bg-stone-100 text-stone-700' : 'bg-stone-100 text-stone-400'}`}>{option.icon}</div>
                  <h2 className="font-bold">{option.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-stone-500">{option.description}</p>
                  {!isAllowed && <p className="mt-3 text-[11px] font-semibold text-stone-400">Not assigned to this account</p>}
                </button>
              );
            })}
          </div>
          {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <p className="mt-5 text-center text-xs text-stone-400">You can choose a portal explicitly after every login instead of silently opening Student.</p>
        </section>
      </main>
    );
  }
  if (session && selectedRole) return <>{children}</>;

  return (
    <main className="min-h-screen bg-stone-950 text-white flex items-center justify-center p-5">
      <section className="w-full max-w-md rounded-3xl bg-white text-stone-900 p-7 shadow-2xl" aria-labelledby="auth-title">
        <div className="mb-6">
          <div className="mb-4 inline-flex rounded-2xl bg-orange-500 p-3 text-white" aria-hidden="true"><ShieldCheck /></div>
          <h1 id="auth-title" className="text-3xl font-black tracking-tight">Tech Cafe</h1>
          <p className="mt-1 text-sm text-stone-500">Campus food, ordering and delivery — all in one place.</p>
        </div>
        <div className="grid grid-cols-2 rounded-xl bg-stone-100 p-1 mb-5" role="tablist" aria-label="Authentication mode">
          <button type="button" role="tab" aria-selected={mode === 'signin'} onClick={() => setMode('signin')} className={`rounded-lg py-2 text-sm font-bold ${mode === 'signin' ? 'bg-white shadow' : 'text-stone-500'}`}>Sign in</button>
          <button type="button" role="tab" aria-selected={mode === 'signup'} onClick={() => setMode('signup')} className={`rounded-lg py-2 text-sm font-bold ${mode === 'signup' ? 'bg-white shadow' : 'text-stone-500'}`}>Create account</button>
        </div>
        <div className="grid grid-cols-2 gap-2 mb-5">
          <button type="button" disabled={busy} onClick={() => void oauth('google')} className="rounded-xl border border-stone-200 py-2.5 text-sm font-semibold hover:bg-stone-50 disabled:opacity-50">Google</button>
          <button type="button" disabled={busy} onClick={() => void oauth('github')} className="rounded-xl border border-stone-200 py-2.5 text-sm font-semibold hover:bg-stone-50 disabled:opacity-50 flex items-center justify-center gap-2"><Github size={16} aria-hidden="true"/> GitHub</button>
        </div>
        <div className="flex items-center gap-3 mb-5 text-xs text-stone-400" aria-hidden="true"><span className="h-px flex-1 bg-stone-200"/>OR<span className="h-px flex-1 bg-stone-200"/></div>
        <form onSubmit={submit} className="space-y-3">
          {mode === 'signup' && <label className="block"><span className="sr-only">Full name</span><input required value={name} onChange={e => setName(e.target.value)} placeholder="Full name" autoComplete="name" className="w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-orange-400" /></label>}
          <label className="block"><span className="sr-only">College email</span><input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="College email" autoComplete="email" className="w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-orange-400" /></label>
          <label className="block"><span className="sr-only">Password</span><input required minLength={6} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} className="w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-orange-400" /></label>
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
          <button type="submit" disabled={busy} className="w-full rounded-xl bg-orange-500 py-3 font-bold text-white hover:bg-orange-600 disabled:opacity-50">{busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}</button>
        </form>
        {mode === 'signin' && <button type="button" disabled={busy} onClick={() => void resetPassword()} className="mt-4 w-full text-sm font-semibold text-orange-600 hover:underline flex items-center justify-center gap-2"><Mail size={15} aria-hidden="true"/> Forgot password?</button>}
      </section>
    </main>
  );
}
