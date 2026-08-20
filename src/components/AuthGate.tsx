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
import { auth } from '../firebase';

type Mode = 'signin' | 'signup' | 'reset';

type Props = { children: ReactNode };

export default function AuthGate({ children }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage('');

    try {
      if (mode === 'reset') {
        await sendPasswordResetEmail(auth, email.trim());
        setMessage('Password reset instructions have been sent to your email.');
        return;
      }

      if (mode === 'signup') {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) await updateProfile(credential.user, { displayName: name.trim() });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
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
      await signInWithPopup(auth, provider);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Google sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut() {
    try {
      await signOut(auth);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Sign out failed.');
    }
  }

  if (loading) return <div style={styles.loading}>Loading Tech Cafe…</div>;

  if (user) {
    return (
      <>
        {children}
        <button type="button" onClick={() => void handleSignOut()} style={styles.logout}>
          Sign out
        </button>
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
            <button type="button" style={{ ...styles.tab, ...(mode === 'signin' ? styles.activeTab : {}) }} onClick={() => { setMode('signin'); setMessage(''); }}>
              Sign in
            </button>
            <button type="button" style={{ ...styles.tab, ...(mode === 'signup' ? styles.activeTab : {}) }} onClick={() => { setMode('signup'); setMessage(''); }}>
              Create account
            </button>
          </div>
        )}

        <form onSubmit={submit} style={styles.form}>
          {mode === 'signup' && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required style={styles.input} />}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="College email" autoComplete="email" required style={styles.input} />
          {mode !== 'reset' && <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (8+ characters)" minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required style={styles.input} />}
          <button disabled={busy} style={styles.primary}>
            {busy ? 'Please wait…' : mode === 'reset' ? 'Send reset email' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        {mode === 'signin' && <button type="button" onClick={() => { setMode('reset'); setMessage(''); }} style={styles.link}>Forgot password?</button>}
        {mode === 'reset' && <button type="button" onClick={() => { setMode('signin'); setMessage(''); }} style={styles.link}>Back to sign in</button>}

        {mode !== 'reset' && (
          <>
            <div style={styles.divider}>or continue with</div>
            <button type="button" disabled={busy} onClick={() => void signInWithGoogle()} style={styles.social}>
              G&nbsp; Continue with Google
            </button>
          </>
        )}

        {message && <div style={styles.message}>{message}</div>}
        <p style={styles.legal}>By continuing, you agree to use Tech Cafe responsibly on campus.</p>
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
  input: { width: '100%', boxSizing: 'border-box', border: '1px solid #d1d5db', borderRadius: 11, padding: '13px 14px', fontSize: 15, outline: 'none' },
  primary: { border: 0, borderRadius: 11, padding: '13px 14px', background: '#111827', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  link: { display: 'block', margin: '12px auto 0', border: 0, background: 'transparent', color: '#4A5D4E', cursor: 'pointer', fontWeight: 700, fontSize: 13 },
  divider: { textAlign: 'center', color: '#9ca3af', fontSize: 12, margin: '20px 0 12px' },
  social: { width: '100%', border: '1px solid #d1d5db', background: '#fff', borderRadius: 11, padding: '12px 8px', fontWeight: 600, cursor: 'pointer' },
  message: { marginTop: 16, padding: 12, borderRadius: 10, background: '#f3f4f6', color: '#374151', fontSize: 13 },
  legal: { margin: '18px 0 0', color: '#9ca3af', fontSize: 11, lineHeight: 1.5 },
  logout: { position: 'fixed', top: 10, right: 12, zIndex: 100, border: '1px solid #d1d5db', background: '#fff', color: '#111827', borderRadius: 10, padding: '7px 10px', fontSize: 12, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,.08)' },
};
