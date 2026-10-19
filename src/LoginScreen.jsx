import { useState, useRef, useEffect } from 'react';
import avatarImg from './assets/avatar.jpg';
import './LoginScreen.css';

export default function LoginScreen({ onLoginSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!password || loading) return;

    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        throw new Error('Incorrect password');
      }

      const data = await response.json();
      onLoginSuccess(data.token);
    } catch (err) {
      setError(err.message || 'Incorrect password');
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
        if (inputRef.current) {
          inputRef.current.select();
        }
      }, 500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="macos-lockscreen">
      <div className={`macos-login-center ${isShaking ? 'macos-shake' : ''}`}>
        {/* Profile Avatar */}
        <div className="macos-avatar-frame">
          <img
            src={avatarImg}
            alt="Profile Avatar"
            className="macos-avatar-img"
          />
        </div>

        {/* macOS Glass Password Box */}
        <form onSubmit={handleSubmit} style={{ margin: 0, padding: 0 }}>
          <div className={`macos-glass-input-wrapper ${isFocused ? 'focused' : ''}`}>
            <input
              ref={inputRef}
              type="password"
              className="macos-glass-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={isFocused ? 'Enter Password' : ''}
              disabled={loading}
              autoComplete="current-password"
            />

            <button
              type="submit"
              className={`macos-submit-btn ${password || loading ? 'visible' : ''}`}
              disabled={loading || !password}
              aria-label="Submit Password"
            >
              {loading ? (
                <div className="macos-login-spinner" />
              ) : (
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              )}
            </button>
          </div>
        </form>

        {error && <div className="macos-error-badge">{error}</div>}
      </div>
    </div>
  );
}