import React, { useState } from 'react';
import assets from '../assets/assets';

const LoginPage = () => {
  const [currState, setCurrState] = useState('Sign up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [bioVisible, setBioVisible] = useState(false); // Track bio visibility after initial submission

  // Form Submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreedToTerms) {
      alert('You must agree to the terms and conditions!');
      return;
    }

    // Handle Sign Up Logic
    if (currState === 'Sign up') {
      if (!bioVisible) {
        // Show bio input after initial submit
        setBioVisible(true);
        return; // Don't submit yet, just show the bio field
      }

      // If bio is visible, submit the full form (including bio)
      console.log("Sign Up Submitted", { fullName, email, password, bio });
    } else {
      // Handle Login Logic
      console.log("Login Submitted", { email, password });
    }
  };

  return (
    <div className="text-white h-screen flex items-center justify-center py-10 px-6 md:px-20 backdrop-blur-xl">
      <div className="flex justify-center w-full max-w-4xl flex-col md:flex-row">
        <img src={assets.logo_big} alt="Logo" className="w-60 md:w-72 mb-8 md:mb-0 mx-auto" />

        <div className="bg-[#1c1f3a]/70 text-white rounded-2xl w-full max-w-[370px] px-8 py-6 md:px-10 md:py-8 border-2 border-white/40">
          <p className="text-2xl font-bold py-4 text-center">{currState}</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Full Name (Only for Sign Up) */}
            {currState === 'Sign up' && !bioVisible && (
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg bg-[#1c1f3a]/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
              />
            )}

            {/* Email Input (Visible only before bio section appears) */}
            {!bioVisible && (
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg bg-[#1c1f3a]/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
              />
            )}

            {/* Password Input (Visible only before bio section appears) */}
            {!bioVisible && (
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg bg-[#1c1f3a]/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
              />
            )}

            {/* Bio (Only for Sign Up and after initial submit) */}
            {currState === 'Sign up' && bioVisible && (
              <>
                <textarea
                  id="bio"
                  onChange={(e) => setBio(e.target.value)}
                  value={bio}
                  required
                  placeholder="Write something about yourself..."
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-[#1c1f3a]/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </>
            )}

            {/* Terms and Conditions Checkbox */}
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-4 h-4 text-indigo-500 focus:ring-0"
              />
              <label htmlFor="terms" className="text-sm text-gray-400">
                I agree to the{' '}
                <span className="text-indigo-500 cursor-pointer">Terms and Conditions</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:bg-gray-500"
              disabled={!agreedToTerms}
            >
              {currState === 'Sign up' ? 'Create Account' : 'Login Now'}
            </button>
          </form>

          {/* Switch between Login and Sign Up */}
          <p className="mt-4 text-center text-sm text-gray-400">
            {currState === 'Sign up' ? "Already have an account?" : "Don't have an account?"}
            <span
              onClick={() => {
                setCurrState(currState === 'Sign up' ? 'Login' : 'Sign up');
                setBio(''); // Clear bio when switching to login
                setBioVisible(false); // Hide bio and reset visibility state
              }}
              className="text-indigo-500 cursor-pointer"
            >
              {currState === 'Sign up' ? ' Login ' : ' Sign up '}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
