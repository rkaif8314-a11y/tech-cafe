import { FormEvent, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

type Mode = 'signin' | 'signup' | 'reset';
type Role = 'student' | 'kitchen_admin' | 'delivery_partner';
type Props = { children: ReactNode };

type Profile = {
  uid: string;
  email: string;
  name: string;
  role: Role;
  studentId?: string;
  program?: string;
  discipline?: string;
  phone?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
};

const PROGRAMS = ['B.Tech', 'M.Tech', 'M.Sc', 'Ph.D.', 'Other'];
const DISCIPLINES = [
  'Computer Science & Engineering',
  'Electrical Engineering',
  'Electronics & Communication Engineering',
  'Mechanical Engineering',
  'Data Science & Artificial Intelligence',
  'Civil Engineering',
  'Other',
];

export default function AuthGate({ children }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<Mode>('signin');
  const [requestedRole, setRequestedRole] = useState<Role>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [program, setProgram] = useState('B.Tech');
  const [discipline, setDiscipline] = useState('Electrical Engineering');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [needsProfile, setNeedsProfile] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setLoading(true);
      setMessage('');
      if (!nextUser) {
        setProfile(null);
        setNeedsProfile(false);
        setLoading(false);
        return;
      }

      try {
        const snapshot = await getDoc(doc(db, 'profiles', nextUser.uid));
        if (snapshot.exists()) {
          const saved = snapshot.data() as Profile;
          setProfile(saved);
          localStorage.setItem('techcafe-role', saved.role);
          setNeedsProfile(false);
        } else {
          setProfile(null);
          setNeedsProfile(true);
          setEmail(nextUser.email || '');
          setName(nextUser.displayName || '');
        }
      } catch (error) {
        console.error('Profile lookup failed:', error);
        setProfile(null);
        setNeedsProfile(true);
      } finally {
        setLoading(false);
      }
    });
  }, []);

  async function verifyRequestedRole(nextUser: User) {
    const snapshot = await getDoc(doc(db, 'profiles', nextUser.uid));
    if (!snapshot.exists()) {
      if (requestedRole !== 'student') {
        await signOut(auth);
        throw new Error('This account is not registered as a delivery partner or admin.');
      }
      return;
    }

    const savedRole = String(snapshot.data().role || 'student');
    const normalizedRole: Role =
      savedRole === 'delivery_partner'
        ? 'delivery_partner'
        : savedRole === 'kitchen_admin' || savedRole === 'admin'
          ? 'kitchen_admin'
          : 'student';

    if (normalizedRole !== requestedRole) {
      await signOut(auth);
      throw new Error(`This account is registered as ${normalizedRole === 'kitchen_admin' ? 'Admin' : normalizedRole === 'delivery_partner' ? 'Delivery Partner' : 'Student'}. Please select the matching portal.`);
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const normalizedEmail = email.trim().toLowerCase();
      if (mode === 'reset') {
        await sendPasswordResetEmail(auth, normalizedEmail);
        setMessage('Password reset instructions have been sent to your email.');
        return;
      }
      if (mode === 'signup') {
        const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
        if (name.trim()) await updateProfile(credential.user, { displayName: name.trim() });
      } else {
        const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
        await verifyRequestedRole(credential.user);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Authentication failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function signInWithGoogle() {
    setBusy(true);
    setMessage('');
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      await verifyRequestedRole(result.user);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Google sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function saveProfile(event: FormEvent) {
    event.preventDefault();
    if (!user?.email) return;
    setBusy(true);
    setMessage('');

    try {
      if (!name.trim()) throw new Error('Please enter your name.');
      if (!studentId.trim()) throw new Error('Please enter your IIT Bhilai ID / Student ID.');

      // New accounts are always students. Admin/delivery roles are assigned
      // separately by an authorized administrator, never by the user.
      const nextProfile: Profile = {
        uid: user.uid,
        email: user.email.toLowerCase(),
        name: name.trim(),
        role: profile?.role || 'student',
        studentId: studentId.trim(),
        program,
        discipline,
        ...(profile?.phone ? { phone: profile.phone } : {}),
        ...(profile?.createdAt ? { createdAt: profile.createdAt } : { createdAt: serverTimestamp() }),
        updatedAt: serverTimestamp(),
      };

      await setDoc(doc(db, 'profiles', user.uid), nextProfile, { merge: true });
      setProfile(nextProfile);
      localStorage.setItem('techcafe-role', nextProfile.role);
      setNeedsProfile(false);
      window.location.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save your profile.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut() {
    try {
      localStorage.removeItem('techcafe-role');
      await signOut(auth);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Sign out failed.');
    }
  }

  if (loading) return <div style={styles.loading}>Loading Tech Cafe…</div>;

  if (user && needsProfile) {
    return (
      <main style={styles.page}>
        <section style={styles.card}>
          <div style={styles.logo}>☕</div>
          <h1 style={styles.title}>Complete your profile</h1>
          <p style={styles.subtitle}>One-time setup before entering Tech Cafe.</p>
          <form onSubmit={saveProfile} style={styles.form}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required style={styles.input} />
            <input value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="Student ID / Roll number" required style={styles.input} />
            <div style={styles.readonlyRole}>Account type: <strong>Student</strong></div>
            <select value={program} onChange={(e) => setProgram(e.target.value)} style={styles.input}>
              {PROGRAMS.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={discipline} onChange={(e) => setDiscipline(e.target.value)} style={styles.input}>
              {DISCIPLINES.map((item) => <option key={item}>{item}</option>)}
            </select>
            <button disabled={busy} style={styles.primary}>{busy ? 'Saving…' : 'Continue to Tech Cafe'}</button>
          </form>
          {message && <div style={styles.message}>{message}</div>}
          <p style={styles.legal}>Any valid email address can use Tech Cafe. Your account data is linked to your Firebase user ID.</p>
        </section>
      </main>
    );
  }

  if (user && profile) {
    return (
      <>
        {children}
        <button type="button" onClick={() => void handleSignOut()} style={styles.logout}>Sign out</button>
      </>
    );
  }

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <div style={styles.logo}>☕</div>
        <h1 style={styles.title}>Tech Cafe</h1>
        <p style={styles.subtitle}>Campus food, made simple.</p>

        {mode !== 'reset' && (
          <div style={styles.tabs}>
            <button type="button" style={{ ...styles.tab, ...(mode === 'signin' ? styles.activeTab : {}) }} onClick={() => { setMode('signin'); setRequestedRole('student'); setMessage(''); }}>Sign in</button>
            <button type="button" style={{ ...styles.tab, ...(mode === 'signup' ? styles.activeTab : {}) }} onClick={() => { setMode('signup'); setMessage(''); }}>Create account</button>
          </div>
        )}

        <form onSubmit={submit} style={styles.form}>
          {mode === 'signup' && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required style={styles.input} />}
          {mode === 'signin' && (
            <select value={requestedRole} onChange={(e) => setRequestedRole(e.target.value as Role)} style={styles.input} aria-label="Choose portal">
              <option value="student">Student / Customer</option>
              <option value="delivery_partner">Delivery Partner</option>
              <option value="kitchen_admin">Tech Cafe Admin</option>
            </select>
          )}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" autoComplete="email" required style={styles.input} />
          {mode !== 'reset' && <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (8+ characters)" minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required style={styles.input} />}
          <button disabled={busy} style={styles.primary}>{busy ? 'Please wait…' : mode === 'reset' ? 'Send reset email' : mode === 'signin' ? 'Sign in' : 'Create account'}</button>
        </form>

        {mode === 'signin' && <button type="button" onClick={() => { setMode('reset'); setMessage(''); }} style={styles.link}>Forgot password?</button>}
        {mode === 'reset' && <button type="button" onClick={() => { setMode('signin'); setMessage(''); }} style={styles.link}>Back to sign in</button>}

        {mode !== 'reset' && (
          <>
            <div style={styles.divider}>or continue with</div>
            <button type="button" disabled={busy} onClick={() => void signInWithGoogle()} style={styles.social}>G&nbsp; Continue with Google</button>
          </>
        )}

        {message && <div style={styles.message}>{message}</div>}
        <p style={styles.legal}>Any valid email address can use Tech Cafe.</p>
      </section>
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  loading: { minHeight: '100vh', display: 'grid', placeItems: 'center', fontFamily: 'Inter,system-ui,sans-serif' },
  page: { minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: 'linear-gradient(135deg,#fff7ed,#f8fafc)', fontFamily: 'Inter,system-ui,sans-serif' },
  card: { width: '100%', maxWidth: 430, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 24, padding: 32, boxShadow: '0 20px 60px rgba(15,23,42,.10)' },
  logo: { width: 58, height: 58, borderRadius: 18, display: 'grid', placeItems: 'center', fontSize: 30, background: '#111827', color: '#fff', marginBottom: 18 },
  title: { margin: 0, fontSize: 32, color: '#111827' },
  subtitle: { margin: '6px 0 24px', color: '#6b7280' },
  tabs: { display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#f3f4f6', borderRadius: 12, padding: 4, marginBottom: 18 },
  tab: { border: 0, background: 'transparent', padding: '10px 8px', borderRadius: 9, cursor: 'pointer', color: '#6b7280', fontWeight: 600 },
  activeTab: { background: '#fff', color: '#111827', boxShadow: '0 1px 3px rgba(0,0,0,.08)' },
  form: { display: 'grid', gap: 12 },
  input: { width: '100%', boxSizing: 'border-box', border: '1px solid #d1d5db', borderRadius: 11, padding: '13px 14px', fontSize: 15, outline: 'none', background: '#fff' },
  readonlyRole: { border: '1px solid #e5e7eb', borderRadius: 11, padding: '13px 14px', fontSize: 14, color: '#6b7280', background: '#f9fafb' },
  primary: { border: 0, borderRadius: 11, padding: '13px 14px', background: '#111827', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  link: { display: 'block', margin: '12px auto 0', border: 0, background: 'transparent', color: '#4A5D4E', cursor: 'pointer', fontWeight: 700, fontSize: 13 },
  divider: { textAlign: 'center', color: '#9ca3af', fontSize: 12, margin: '20px 0 12px' },
  social: { width: '100%', border: '1px solid #d1d5db', background: '#fff', borderRadius: 11, padding: '12px 8px', fontWeight: 600, cursor: 'pointer' },
  message: { marginTop: 16, padding: 12, borderRadius: 10, background: '#f3f4f6', color: '#374151', fontSize: 13 },
  legal: { margin: '18px 0 0', color: '#9ca3af', fontSize: 11, lineHeight: 1.5 },
  logout: { position: 'fixed', top: 10, right: 12, zIndex: 100, border: '1px solid #d1d5db', background: '#fff', color: '#111827', borderRadius: 10, padding: '7px 10px', fontSize: 12, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,.08)' },
};
