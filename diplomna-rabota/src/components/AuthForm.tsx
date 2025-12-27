import React, { useState } from 'react';
import './AuthForm.css';

export interface AuthFormProps {
  title: string;
  onSubmit: (email: string, password: string) => Promise<any>;
  submitButtonText?: string;
  footerLink?: React.ReactNode;
}

export default function AuthForm({
  title,
  onSubmit,
  submitButtonText = 'Submit',
  footerLink,
}: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const result = await onSubmit(email, password);

      if ((result as any)?.error) {
        setError((result as any).error || 'Operation failed');
      } else if ((result as any)?.message) {
        setMessage((result as any).message || 'Success!');
        setEmail('');
        setPassword('');
      }
    } catch (err: any) {
      setError(err?.error || err?.message || 'Network or server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>{title}</h2>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading} className="auth-button">
          {loading ? 'Processing…' : submitButtonText}
        </button>

        {message && <div className="auth-message success">{message}</div>}
        {error && <div className="auth-message error">{error}</div>}
      </form>

      {footerLink && <div className="auth-footer">{footerLink}</div>}
    </div>
  );
}
