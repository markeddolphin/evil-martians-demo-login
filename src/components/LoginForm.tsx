import { useState, FormEvent } from 'react';
import './LoginForm.css';

interface LoginFormState {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

// Mocked fetch function
const mockLogin = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock validation
      if (email === 'demo@example.com' && password === 'password123') {
        resolve({ success: true, message: 'Login successful!' });
      } else if (!email.includes('@')) {
        resolve({ success: false, message: 'Invalid email format' });
      } else {
        resolve({ success: false, message: 'Invalid email or password' });
      }
    }, 1500);
  });
};

const LoginForm = () => {
  const [formData, setFormData] = useState<LoginFormState>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await mockLogin(formData.email, formData.password);
      
      if (response.success) {
        setIsSuccess(true);
      } else {
        setErrors({ general: response.message });
      }
    } catch {
      setErrors({ general: 'An unexpected error occurred' });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="login-success animate-scale-in">
        <div className="login-success-icon">
          <svg className="login-success-check" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="login-success-title">Welcome back!</h2>
        <p className="login-success-message">You've successfully signed in.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="login-form">
      {/* General Error */}
      <div className={`login-error-container ${errors.general ? 'login-error-visible' : ''}`}>
        {errors.general && (
          <div className="login-error animate-fade-in">
            <p className="login-error-text">
              <svg className="login-error-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {errors.general}
            </p>
          </div>
        )}
      </div>

      {/* Email Field */}
      <div className="login-field">
        <label 
          htmlFor="email" 
          className={`login-label ${focusedField === 'email' ? 'login-label-focused' : ''}`}
        >
          Email address
        </label>
        <div className="login-input-wrapper">
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className={`login-input ${errors.email ? 'login-input-error' : ''}`}
            placeholder="you@example.com"
          />
          {formData.email && !errors.email && (
            <div className="login-input-check">
              <svg className="login-check-icon animate-scale-in" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>
        <div className={`login-field-error-container ${errors.email ? 'login-field-error-visible' : ''}`}>
          {errors.email && (
            <p className="login-field-error animate-fade-in">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Password Field */}
      <div className="login-field">
        <div className="login-label-row">
          <label 
            htmlFor="password" 
            className={`login-label ${focusedField === 'password' ? 'login-label-focused' : ''}`}
          >
            Password
          </label>
          <button
            type="button"
            className="login-forgot-link"
          >
            Forgot password?
          </button>
        </div>
        <div className="login-input-wrapper">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
            className={`login-input login-input-password ${errors.password ? 'login-input-error' : ''}`}
            placeholder="Enter your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="login-password-toggle"
          >
            {showPassword ? (
              <svg className="login-eye-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            ) : (
              <svg className="login-eye-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>
        <div className={`login-field-error-container ${errors.password ? 'login-field-error-visible' : ''}`}>
          {errors.password && (
            <p className="login-field-error animate-fade-in">{errors.password}</p>
          )}
        </div>
      </div>

      {/* Remember Me */}
      <div className="login-remember">
        <button
          type="button"
          role="checkbox"
          aria-checked={formData.rememberMe}
          onClick={() => setFormData({ ...formData, rememberMe: !formData.rememberMe })}
          className={`login-checkbox ${formData.rememberMe ? 'login-checkbox-checked' : ''}`}
        >
          {formData.rememberMe && (
            <svg className="login-checkbox-check" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
        <label 
          className="login-remember-label"
          onClick={() => setFormData({ ...formData, rememberMe: !formData.rememberMe })}
        >
          Remember me for 30 days
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className={`login-submit ${isLoading ? 'login-submit-loading' : ''}`}
      >
        {isLoading ? (
          <span className="login-submit-loading-content">
            <svg className="login-spinner animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="login-spinner-circle" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="login-spinner-path" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Signing in...
          </span>
        ) : (
          'Sign in'
        )}
      </button>

      {/* Divider */}
      <div className="login-divider">
        <div className="login-divider-line" />
        <div className="login-divider-text">
          <span className="login-divider-label">Or continue with</span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="login-social">
        <button
          type="button"
          className="login-social-button"
        >
          <svg className="login-social-icon" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google
        </button>
        <button
          type="button"
          className="login-social-button"
        >
          <svg className="login-social-icon" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          GitHub
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
