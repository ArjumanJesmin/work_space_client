"use client";

import { useState } from "react";
import { ChevronLast } from "lucide-react";

const AuthPage = () => {
  const [isSignUp, setIsSignUp] = useState(true);

  const toggleForm = () => setIsSignUp((p) => !p);

  return (
    <div
      className="flex flex-col items-center min-h-screen justify-center
                    bg-[var(--color-background)] text-[var(--color-foreground)] p-4"
    >
      {/* Form Header */}
      <div className="text-center mb-6 xs:mb-8 lg:mb-10">
        <div
          className="inline-flex items-center px-4 py-2 rounded-full
                     border border-[var(--color-border)] 
                     bg-[var(--color-card)] text-[var(--color-card-foreground)]"
        >
          {/* Chevron icon on the left */}
          {/* <ChevronLast className="mr-2 h-4 w-4 text-[var(--color-primary)]" /> */}

          {/* Dynamic title with emoji */}
          <span className="text-sm xs:text-base font-semibold">
            {isSignUp ? "🪐 Join Work Space" : "🕊️ Welcome Back"}
          </span>
        </div>

        {/* SignUp / SignIn text under title */}
        <p className="mt-2 text-base font-medium text-[var(--color-muted-foreground)]">
          {isSignUp ? "Sign Up to create your account" : "Sign In to continue"}
        </p>
      </div>

      {/* Toggle Button */}
      <button
        onClick={toggleForm}
        className="mt-4 rounded-lg px-5 py-2
                   bg-[var(--color-primary)] text-[var(--color-primary-foreground)]
                   hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
      >
        {isSignUp
          ? "Already have an account? Click to Welcome Back"
          : "New here? Click to Join Work Space"}
      </button>
    </div>
  );
};

export default AuthPage;
