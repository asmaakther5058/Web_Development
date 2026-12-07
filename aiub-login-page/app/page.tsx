"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import "./globals.css";

export default function Home() {
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
 function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    alert(
      "This is a static login page. Authentication is not connected."
    );
  }

  return (
    <main className="page-container">
      <section className="login-card">
        {/* University Header */}
        <header className="university-header">
          <div className="logo-container">
            <img
              src="/aiub-logo.png"
              alt="AIUB Logo"
              className="university-logo"
            />
          </div>

          <div className="university-info">
            <h1>
              AMERICAN INTERNATIONAL
              <br />
              UNIVERSITY-BANGLADESH
            </h1>

            <p>— where leaders are created.</p>
          </div>
        </header>

        {/* Login Instruction */}
        <p className="login-instruction">
          Sign in with your organizational id number.
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="form-group">
            <input
              type="text"
              placeholder="User Name"
              value={username}
              onChange={(event) =>
                setUsername(event.target.value)
              }
              required
            />

            {!username && (
              <p className="error-message">
                The User Name field is required.
              </p>
            )}
          </div>

          {/* Password */}
          <div className="form-group password-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />

            {!password && (
              <p className="error-message">
                The Password field is required.
              </p>
            )}
          </div>

          {/* Login Button */}
          <button type="submit" className="login-button">
            Log In
          </button>
        </form>

        {/* Account Recovery */}
        <a href="#" className="forgot-password">
          Can’t access your account?
        </a>
      </section>
    </main>
  );
}
