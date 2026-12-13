import React, { useState } from 'react';

const ACCOUNT_KEY = 'roam-india-accounts';
const ITERATIONS = 120000;

function readAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || '{}');
    return accounts && typeof accounts === 'object' ? accounts : {};
  } catch {
    return {};
  }
}

function toHex(bytes) {
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error('Secure password storage is unavailable in this browser context.');
  }
  const encoder = new TextEncoder();
  const key = await window.crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const result = await window.crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: encoder.encode(salt), iterations: ITERATIONS, hash: 'SHA-256' },
    key,
    256,
  );
  return toHex(result);
}

function makeSalt() {
  const bytes = window.crypto.getRandomValues(new Uint8Array(16));
  return toHex(bytes);
}

export default function Login({ onSuccess, onBack, whiteBackground = false, onToggleBackground }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setMessage('');
    setError('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setBusy(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const accounts = readAccounts();

      if (mode === 'signup' || mode === 'forgot') {
        if (password.length < 8) throw new Error('Use a password with at least 8 characters.');
        if (password !== confirmPassword) throw new Error('The passwords do not match.');
        if (mode === 'signup' && !name.trim()) throw new Error('Please enter your name.');
        if (mode === 'signup' && accounts[normalizedEmail]) throw new Error('An account with this email already exists. Please sign in.');
        if (mode === 'forgot' && !accounts[normalizedEmail]) throw new Error('No account was found for this email address.');

        const salt = makeSalt();
        const passwordHash = await hashPassword(password, salt);
        accounts[normalizedEmail] = {
          name: mode === 'signup' ? name.trim() : accounts[normalizedEmail].name,
          salt,
          passwordHash,
        };
        localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));

        if (mode === 'signup') {
          onSuccess?.(accounts[normalizedEmail].name);
        } else {
          changeMode('login');
          setMessage('Password updated. You can now sign in.');
        }
      } else {
        const account = accounts[normalizedEmail];
        if (!account || await hashPassword(password, account.salt) !== account.passwordHash) {
          throw new Error('Email or password is incorrect.');
        }
        onSuccess?.(account.name);
      }
    } catch (submitError) {
      setError(submitError.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const heading = mode === 'signup' ? <>Create your <em>account.</em></> : mode === 'forgot' ? <>Reset your <em>password.</em></> : <>Welcome <em>back.</em></>;

  return (
    <main className={`login-page${whiteBackground ? ' theme-white' : ' theme-dark'}`}>
      <header className="detail-topbar">
        <a className="brand" href="#home" onClick={onBack} aria-label="Roam India home">
          <span className="brand-mark">r.</span><span>roam<span className="brand-light">india</span></span>
        </a>
        <div className="detail-header-actions">
          <button className="theme-toggle" type="button" onClick={onToggleBackground} aria-pressed={whiteBackground} aria-label={`Switch to ${whiteBackground ? 'dark' : 'white'} background`}>{whiteBackground ? '◐ Dark' : '◯ White'}</button>
          {onBack && <button className="text-link" type="button" onClick={onBack}>Browse as guest →</button>}
        </div>
      </header>
      <section className="login-card">
        <p className="eyebrow"><span className="eyebrow-line" />YOUR NEXT CHAPTER</p>
        <h1>{heading}</h1>
        <p className="login-intro">{mode === 'signup' ? 'Create an account to keep your favorite places and travel inspiration close.' : mode === 'forgot' ? 'Choose a new password for your Roam India account.' : 'Sign in to keep your favorite places and travel inspiration close.'}</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          {mode === 'signup' && <>
            <label htmlFor="login-name">Your name</label>
            <input id="login-name" name="name" autoComplete="name" placeholder="What should we call you?" value={name} onChange={(event) => setName(event.target.value)} required />
          </>}
          <label htmlFor="login-email">Email address</label>
          <input id="login-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="login-password">{mode === 'forgot' ? 'New password' : 'Password'}</label>
          <input id="login-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder={mode === 'login' ? 'Enter your password' : 'At least 8 characters'} value={password} onChange={(event) => setPassword(event.target.value)} minLength={mode === 'login' ? undefined : 8} required />
          {mode !== 'login' && <>
            <label htmlFor="login-confirm-password">Confirm password</label>
            <input id="login-confirm-password" name="confirmPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Enter the password again" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength="8" required />
          </>}
          <label className="password-toggle"><input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} /> Show password</label>
          {mode === 'login' && <button className="login-inline-link" type="button" onClick={() => changeMode('forgot')}>Forgot password?</button>}
          <button className="button button-dark" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : mode === 'forgot' ? 'Update password' : 'Sign in'} <span aria-hidden="true">↗</span></button>
          {error && <p className="login-error" role="alert">{error}</p>}
          {message && <p className="form-success" role="status">{message}</p>}
        </form>
        {mode === 'forgot' && <p className="login-note">This demo stores accounts only in this browser and cannot verify email ownership. For a real site, password resets should use a secure email verification service.</p>}
        {mode !== 'forgot' && <p className="login-switch">{mode === 'signup' ? 'Already have an account?' : 'New to Roam India?'} <button type="button" onClick={() => changeMode(mode === 'signup' ? 'login' : 'signup')}>{mode === 'signup' ? 'Sign in' : 'Create an account'}</button></p>}
      </section>
    </main>
  );
}
