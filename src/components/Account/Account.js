import React, { useState } from "react";
import "./Account.css";

const Account = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: ""
  });

  const [signupForm, setSignupForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleLoginChange = (e) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSignupChange = (e) => {
    setSignupForm({
      ...signupForm,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    setIsLoggedIn(true);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setIsCreatingAccount(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <div className="account">
        <div className="container">
          <h1>My Account</h1>
          <div className="account-content">
            <div className="account-sidebar">
              <div className="account-menu">
                <div className="menu-item active">Dashboard</div>
                <div className="menu-item">Orders</div>
                <div className="menu-item">Addresses</div>
                <div className="menu-item">Account Details</div>
                <div className="menu-item">Reward Points</div>
                <div className="menu-item" onClick={handleLogout}>Logout</div>
              </div>
            </div>
            <div className="account-main">
              <h2>Welcome back!</h2>
              <p>From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.</p>

              <div className="account-stats">
                <div className="stat-card">
                  <h3>Recent Orders</h3>
                  <p>You haven't placed any orders yet.</p>
                </div>
                <div className="stat-card">
                  <h3>Account Details</h3>
                  <p>Manage your password and account details</p>
                </div>
                <div className="stat-card">
                  <h3>Reward Points</h3>
                  <p>0 points</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="account">
      <div className="container">
        <h1>{isCreatingAccount ? "Create Account" : "Login"}</h1>

        {!isCreatingAccount ? (
          <div className="auth-form-container">
            <form className="auth-form" onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label htmlFor="login-email">Email Address</label>
                <input
                  type="email"
                  id="login-email"
                  name="email"
                  value={loginForm.email}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="login-password">Password</label>
                <input
                  type="password"
                  id="login-password"
                  name="password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <button type="submit" className="auth-submit">Login</button>

              <p className="auth-switch">
                Don't have an account?{" "}
                <span onClick={() => setIsCreatingAccount(true)}>Create one</span>
              </p>
            </form>
          </div>
        ) : (
          <div className="auth-form-container">
            <form className="auth-form" onSubmit={handleSignupSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="signup-firstname">First Name</label>
                  <input
                    type="text"
                    id="signup-firstname"
                    name="firstName"
                    value={signupForm.firstName}
                    onChange={handleSignupChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="signup-lastname">Last Name</label>
                  <input
                    type="text"
                    id="signup-lastname"
                    name="lastName"
                    value={signupForm.lastName}
                    onChange={handleSignupChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="signup-email">Email Address</label>
                <input
                  type="email"
                  id="signup-email"
                  name="email"
                  value={signupForm.email}
                  onChange={handleSignupChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="signup-password">Password</label>
                <input
                  type="password"
                  id="signup-password"
                  name="password"
                  value={signupForm.password}
                  onChange={handleSignupChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="signup-confirm-password">Confirm Password</label>
                <input
                  type="password"
                  id="signup-confirm-password"
                  name="confirmPassword"
                  value={signupForm.confirmPassword}
                  onChange={handleSignupChange}
                  required
                />
              </div>

              <button type="submit" className="auth-submit">Create Account</button>

              <p className="auth-switch">
                Already have an account?{" "}
                <span onClick={() => setIsCreatingAccount(false)}>Login</span>
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Account;