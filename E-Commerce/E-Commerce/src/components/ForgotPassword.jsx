import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, ShoppingCart, ArrowLeft, CheckCircle } from 'lucide-react';

// Simulated Pages Router
const PasswordResetApp = () => {
  const [currentPage, setCurrentPage] = useState('forgot'); // 'forgot' or 'reset'
  const [resetToken, setResetToken] = useState('');

  const navigateToReset = (token) => {
    setResetToken(token);
    setCurrentPage('reset');
  };

  const navigateToForgot = () => {
    setCurrentPage('forgot');
    setResetToken('');
  };

  return (
    <div>
      {currentPage === 'forgot' && (
        <ForgotPassword onNavigateToReset={navigateToReset} />
      )}
      {currentPage === 'reset' && (
        <ResetPassword token={resetToken} onBackToForgot={navigateToForgot} />
      )}
    </div>
  );
};

// Forgot Password Page
const ForgotPassword = ({ onNavigateToReset }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async () => {
    if (!email) {
      setMessage({ type: 'error', text: 'Please enter your email address' });
      return;
    }

    if (!email.includes('@')) {
      setMessage({ type: 'error', text: 'Please enter a valid email address' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Simulated API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate success
      setEmailSent(true);
      setMessage({ 
        type: 'success', 
        text: 'Password reset link sent! Check your email.' 
      });

      // Simulate clicking the email link (in real app, user would click link in email)
      setTimeout(() => {
        const mockToken = 'mock-reset-token-' + Date.now();
        onNavigateToReset(mockToken);
      }, 2000);

    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Failed to send reset email. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  if (emailSent) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.header}>
            <div style={styles.logo}>
              <ShoppingCart size={32} />
              <span>gocart</span>
            </div>
            <h1 style={styles.title}>Check Your Email</h1>
          </div>

          <div style={styles.successBox}>
            <div style={styles.successIcon}>
              <CheckCircle size={48} />
            </div>
            <p style={styles.successText}>
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <p style={styles.successSubtext}>
              Click the link in the email to reset your password. The link will expire in 1 hour.
            </p>
            <p style={styles.simulationNote}>
              🔄 Simulating email link click... Redirecting to reset page...
            </p>
          </div>

          <div style={styles.footer}>
            <p style={styles.footerText}>Didn't receive the email?</p>
            <button 
              onClick={() => {
                setEmailSent(false);
                setMessage({ type: '', text: '' });
              }}
              style={styles.resendBtn}
            >
              Resend Email
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>
            <ShoppingCart size={32} />
            <span>gocart</span>
          </div>
          <h1 style={styles.title}>Forgot Password?</h1>
          <p style={styles.subtitle}>
            Enter your email and we'll send you a link to reset your password
          </p>
        </div>

        <div style={styles.form}>
          {message.text && (
            <div style={{
              ...styles.message,
              ...(message.type === 'success' ? styles.messageSuccess : styles.messageError)
            }}>
              {message.text}
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputWrapper}>
              <Mail size={20} style={styles.inputIcon} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter your email"
                style={styles.input}
                disabled={loading}
              />
            </div>
          </div>

          <button 
            onClick={handleSubmit}
            style={{
              ...styles.submitBtn,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
            disabled={loading}
          >
            {loading ? 'Sending Reset Link...' : 'Send Reset Link'}
          </button>
        </div>

        <div style={styles.footer}>
          <button 
            onClick={() => alert('Navigate to login page')}
            style={styles.backLink}
          >
            <ArrowLeft size={16} style={{ marginRight: '0.5rem' }} />
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

// Reset Password Page
const ResetPassword = ({ token, onBackToForgot }) => {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [tokenValid, setTokenValid] = useState(null);
  const [resetSuccess, setResetSuccess] = useState(false);

  useEffect(() => {
    verifyToken();
  }, [token]);

  const verifyToken = async () => {
    try {
      // Simulated token verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate token validation (in real app, this would be an API call)
      if (token && token.startsWith('mock-reset-token')) {
        setTokenValid(true);
      } else {
        setTokenValid(false);
      }
    } catch (error) {
      setTokenValid(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    if (!formData.password) {
      setMessage({ type: 'error', text: 'Please enter a new password' });
      return;
    }

    if (formData.password.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Simulated API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setResetSuccess(true);
      setMessage({ 
        type: 'success', 
        text: 'Password reset successful! You can now login with your new password.' 
      });

    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Failed to reset password. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  if (tokenValid === null) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.loadingBox}>
            <div style={styles.spinner}></div>
            <p>Verifying reset link...</p>
          </div>
        </div>
      </div>
    );
  }

  if (tokenValid === false) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.header}>
            <div style={styles.logo}>
              <ShoppingCart size={32} />
              <span>gocart</span>
            </div>
            <h1 style={styles.title}>Invalid or Expired Link</h1>
          </div>
          <div style={styles.errorBox}>
            <div style={styles.errorIcon}>✕</div>
            <p style={styles.errorText}>
              This password reset link is invalid or has expired.
            </p>
            <button 
              onClick={onBackToForgot}
              style={styles.requestNewBtn}
            >
              Request New Reset Link
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (resetSuccess) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.header}>
            <div style={styles.logo}>
              <ShoppingCart size={32} />
              <span>gocart</span>
            </div>
            <h1 style={styles.title}>Password Reset Complete!</h1>
          </div>

          <div style={styles.successBox}>
            <div style={styles.successIcon}>
              <CheckCircle size={48} />
            </div>
            <p style={styles.successText}>
              Your password has been successfully reset.
            </p>
            <p style={styles.successSubtext}>
              You can now login to your account with your new password.
            </p>
            <button 
              onClick={() => alert('Navigate to login page')}
              style={styles.loginBtn}
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>
            <ShoppingCart size={32} />
            <span>gocart</span>
          </div>
          <h1 style={styles.title}>Reset Password</h1>
          <p style={styles.subtitle}>Enter your new password below</p>
        </div>

        <div style={styles.form}>
          {message.text && (
            <div style={{
              ...styles.message,
              ...(message.type === 'success' ? styles.messageSuccess : styles.messageError)
            }}>
              {message.text}
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>New Password</label>
            <div style={styles.inputWrapper}>
              <Lock size={20} style={styles.inputIcon} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                placeholder="Enter new password (min 6 characters)"
                style={styles.input}
                disabled={loading}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                style={styles.passwordToggle}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Confirm New Password</label>
            <div style={styles.inputWrapper}>
              <Lock size={20} style={styles.inputIcon} />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                placeholder="Confirm new password"
                style={styles.input}
                disabled={loading}
              />
              <button
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.passwordToggle}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            onClick={handleSubmit}
            style={{
              ...styles.submitBtn,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
            disabled={loading}
          >
            {loading ? 'Resetting Password...' : 'Reset Password'}
          </button>
        </div>

        <div style={styles.footer}>
          <button 
            onClick={onBackToForgot}
            style={styles.backLink}
          >
            <ArrowLeft size={16} style={{ marginRight: '0.5rem' }} />
            Back to Forgot Password
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  card: {
    background: 'white',
    borderRadius: '1.5rem',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    width: '100%',
    maxWidth: '450px',
    overflow: 'hidden'
  },
  header: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '2rem',
    textAlign: 'center',
    color: 'white'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontSize: '2rem',
    fontWeight: '800',
    marginBottom: '1rem'
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
    margin: 0
  },
  subtitle: {
    fontSize: '0.95rem',
    opacity: 0.9,
    margin: '0.5rem 0 0 0'
  },
  form: {
    padding: '2rem'
  },
  formGroup: {
    marginBottom: '1.5rem'
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem'
  },
  inputWrapper: {
    position: 'relative'
  },
  inputIcon: {
    position: 'absolute',
    left: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#9ca3af',
    zIndex: 1
  },
  input: {
    width: '100%',
    padding: '0.875rem 3rem 0.875rem 3rem',
    border: '2px solid #e5e7eb',
    borderRadius: '0.75rem',
    fontSize: '1rem',
    transition: 'all 0.3s',
    outline: 'none',
    boxSizing: 'border-box'
  },
  passwordToggle: {
    position: 'absolute',
    right: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    color: '#9ca3af',
    zIndex: 2,
    padding: '0.25rem'
  },
  message: {
    padding: '0.75rem 1rem',
    borderRadius: '0.5rem',
    marginBottom: '1rem',
    fontSize: '0.875rem'
  },
  messageSuccess: {
    background: '#d1fae5',
    color: '#065f46',
    border: '1px solid #10b981'
  },
  messageError: {
    background: '#fee2e2',
    color: '#991b1b',
    border: '1px solid #ef4444'
  },
  submitBtn: {
    width: '100%',
    padding: '1rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '0.75rem',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
  },
  footer: {
    textAlign: 'center',
    padding: '1.5rem 2rem 2rem'
  },
  footerText: {
    fontSize: '0.875rem',
    color: '#6b7280',
    marginBottom: '0.5rem'
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0'
  },
  loadingBox: {
    textAlign: 'center',
    padding: '3rem 2rem',
    color: '#6b7280'
  },
  spinner: {
    width: '3rem',
    height: '3rem',
    border: '4px solid #e5e7eb',
    borderTopColor: '#667eea',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    margin: '0 auto 1rem'
  },
  errorBox: {
    textAlign: 'center',
    padding: '2rem'
  },
  errorIcon: {
    width: '4rem',
    height: '4rem',
    borderRadius: '50%',
    background: '#fee2e2',
    color: '#991b1b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    fontWeight: '700',
    margin: '0 auto 1rem'
  },
  errorText: {
    fontSize: '0.95rem',
    color: '#4b5563',
    marginBottom: '1.5rem'
  },
  requestNewBtn: {
    display: 'inline-block',
    padding: '0.75rem 1.5rem',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  successBox: {
    textAlign: 'center',
    padding: '2rem'
  },
  successIcon: {
    color: '#10b981',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem'
  },
  successText: {
    fontSize: '1rem',
    color: '#1f2937',
    marginBottom: '0.75rem',
    fontWeight: '600'
  },
  successSubtext: {
    fontSize: '0.875rem',
    color: '#6b7280',
    marginBottom: '1.5rem',
    lineHeight: '1.5'
  },
  simulationNote: {
    fontSize: '0.8rem',
    color: '#667eea',
    fontStyle: 'italic',
    marginTop: '1rem',
    padding: '0.5rem',
    background: '#f3f4f6',
    borderRadius: '0.5rem'
  },
  resendBtn: {
    background: 'transparent',
    color: '#667eea',
    border: '2px solid #667eea',
    padding: '0.5rem 1.5rem',
    borderRadius: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '0.875rem'
  },
  loginBtn: {
    display: 'inline-block',
    padding: '0.875rem 2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '1rem',
    marginTop: '1rem'
  }
};

// Add keyframes animation for spinner
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);

export default PasswordResetApp;