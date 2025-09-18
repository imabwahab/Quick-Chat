import React, { useState } from 'react';
import assets from '../assets/assets';
import { useAuth } from '../context/AuthContext';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { BsCheckAll } from 'react-icons/bs';

const LoginPage = () => {
  const { handleAuth } = useAuth();
  const [currState, setCurrState] = useState('Sign up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [bioVisible, setBioVisible] = useState(false); // bio step after first submit

  const isSignup = currState === 'Sign up';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreedToTerms) return;

    if (isSignup) {
      if (!bioVisible) {
        setBioVisible(true);
        return;
      }
      await handleAuth('signup', { fullName, email, password, bio });
    } else {
      await handleAuth('login', { email, password });
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-surface2 text-fg placeholder-faint border border-line focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20 transition';

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 rounded-3xl overflow-hidden border border-line bg-surface/70 backdrop-blur-xl shadow-2xl">

        {/* Brand panel */}
        <div className="relative hidden lg:flex flex-col justify-between p-10 border-r border-line overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(36rem 36rem at -10% -10%, rgba(86,168,255,0.20), transparent 60%), linear-gradient(180deg, #131c28 0%, #111824 100%)',
            }}
          />
          <div className="flex items-center gap-2">
            <img src={assets.logo_icon} alt="" className="w-8 h-8" />
            <span className="font-display font-semibold text-lg tracking-tight">QuickChat</span>
          </div>

          <div>
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight">
              Conversations that<br />keep up with you.
            </h1>
            <p className="mt-4 text-muted text-sm leading-relaxed max-w-sm">
              Fast, focused messaging with presence, read receipts and shared
              moments, built for the way you actually talk.
            </p>

            {/* Live-feel product preview */}
            <div className="mt-8 max-w-xs rounded-2xl border border-line bg-surface/80 backdrop-blur p-4 shadow-xl">
              <div className="flex justify-start">
                <div className="bg-surface2 border border-line text-fg text-sm rounded-2xl rounded-bl-md px-3.5 py-2">
                  Are we still on for tonight?
                </div>
              </div>
              <div className="flex justify-end mt-2">
                <div className="bg-accent text-accentink text-sm rounded-2xl rounded-br-md px-3.5 py-2">
                  <span>Yep, see you at 8 👍</span>
                  <span className="flex items-center justify-end gap-1 font-mono text-[10px] text-accentink/70 mt-0.5">
                    20:14 <BsCheckAll size={13} />
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-3 pl-1">
                <span className="flex gap-0.5">
                  <span className="typing-dot" style={{ animationDelay: '0ms' }} />
                  <span className="typing-dot" style={{ animationDelay: '150ms' }} />
                  <span className="typing-dot" style={{ animationDelay: '300ms' }} />
                </span>
                <span className="font-mono text-[10px] tracking-wide text-faint">TYPING</span>
              </div>
            </div>
          </div>

          <p className="font-mono text-[11px] text-faint tracking-wide">
            Built for real-time. Powered by sockets.
          </p>
        </div>

        {/* Form panel */}
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <img src={assets.logo_icon} alt="" className="w-7 h-7" />
            <span className="font-display font-semibold text-lg tracking-tight">QuickChat</span>
          </div>

          {/* Step cue for signup */}
          {isSignup && (
            <span className="font-mono text-[10px] tracking-widest text-accent mb-2">
              STEP {bioVisible ? '2' : '1'} OF 2
            </span>
          )}

          <h2 className="font-display text-2xl font-semibold tracking-tight">
            {bioVisible ? 'Almost there' : isSignup ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="text-muted text-sm mt-1">
            {bioVisible
              ? 'Tell people a little about yourself.'
              : isSignup
                ? 'Set up your profile to start chatting.'
                : 'Sign in to pick up where you left off.'}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-7">
            {isSignup && !bioVisible && (
              <input
                type="text"
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className={inputClass}
              />
            )}

            {!bioVisible && (
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={inputClass}
              />
            )}

            {!bioVisible && (
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-fg transition"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </button>
              </div>
            )}

            {isSignup && bioVisible && (
              <textarea
                onChange={(e) => setBio(e.target.value)}
                value={bio}
                required
                placeholder="Write something about yourself…"
                rows="4"
                className={`${inputClass} resize-none`}
              />
            )}

            <label className="flex items-start gap-2.5 mt-1 text-sm text-muted cursor-pointer">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-accent"
              />
              <span>
                I agree to the{' '}
                <span className="text-accent">Terms &amp; Conditions</span>
              </span>
            </label>

            <button
              type="submit"
              disabled={!agreedToTerms}
              className="mt-3 bg-accent hover:brightness-110 text-accentink font-medium py-3 px-6 rounded-xl transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {bioVisible ? 'Finish setup' : isSignup ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}
            <button
              type="button"
              onClick={() => {
                setCurrState(isSignup ? 'Login' : 'Sign up');
                setBio('');
                setBioVisible(false);
              }}
              className="ml-1.5 text-accent hover:underline"
            >
              {isSignup ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
