import LoginForm from '@/components/LoginForm';
import './Index.css';

const Index = () => {
  return (
    <div className="index-container">
      {/* Left Panel - Branding */}
      <div className="index-left-panel">
        {/* Animated Background */}
        <div className="index-background-gradient" />
        <div className="index-glow-1" />
        <div className="index-glow-2" />
        <div className="index-glow-3" />
        
        {/* Content */}
        <div className="index-content">
          {/* Logo */}
          <div className="index-logo">
            <div className="index-logo-icon">
              <svg className="index-logo-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="index-logo-text">Nexus</span>
          </div>

          {/* Headline */}
          <h1 className="index-headline">
            Build faster,<br />
            <span className="text-gradient">ship smarter.</span>
          </h1>
          
          <p className="index-subtitle">
            Join thousands of developers who trust Nexus to streamline their workflow and accelerate their projects.
          </p>

          {/* Stats */}
          <div className="index-stats">
            <div>
              <div className="index-stat-value">50K+</div>
              <div className="index-stat-label">Active users</div>
            </div>
            <div>
              <div className="index-stat-value">99.9%</div>
              <div className="index-stat-label">Uptime</div>
            </div>
            <div>
              <div className="index-stat-value">4.9★</div>
              <div className="index-stat-label">User rating</div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="index-decorative">
          <div className="index-avatars">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="index-avatar"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <p className="index-joined-text">
            <span className="index-joined-number">1,200+</span> joined this week
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="index-right-panel">
        <div className="index-form-wrapper">
          {/* Mobile Logo */}
          <div className="index-mobile-logo">
            <div className="index-logo-icon">
              <svg className="index-logo-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="index-logo-text">Nexus</span>
          </div>

          {/* Form Card */}
          <div className="index-form-card animate-fade-in">
            <div className="index-form-header">
              <h2 className="index-form-title">Welcome back</h2>
              <p className="index-form-subtitle">Sign in to your account to continue</p>
            </div>

            <LoginForm />

            {/* Sign Up Link */}
            <p className="index-signup-text">
              Don't have an account?{' '}
              <button className="index-signup-link">Sign up for free</button>
            </p>
          </div>

          {/* Footer */}
          <p className="index-footer">
            By signing in, you agree to our{' '}
            <button className="index-footer-link">Terms</button>
            {' '}and{' '}
            <button className="index-footer-link">Privacy Policy</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
