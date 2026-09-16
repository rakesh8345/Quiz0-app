import React, { createContext, useContext, useState } from 'react';
import {
  ClerkProvider as RealClerkProvider,
  useUser as useRealUser,
  useAuth as useRealAuth,
  SignedIn as RealSignedIn,
  SignedOut as RealSignedOut,
  SignInButton as RealSignInButton,
  SignUpButton as RealSignUpButton,
  UserButton as RealUserButton,
} from '@clerk/clerk-react';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const isClerkConfigured = !!(PUBLISHABLE_KEY && PUBLISHABLE_KEY.startsWith('pk_'));

// Mock Auth Context for zero-config offline/development mode
const MockAuthContext = createContext(null);

export const MockAuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 'demo-user-123',
    fullName: 'Demo Developer',
    firstName: 'Demo',
    primaryEmailAddress: { emailAddress: 'dev@techquiz.io' },
  });
  const [isSignedIn, setIsSignedIn] = useState(true);

  return (
    <MockAuthContext.Provider
      value={{
        user,
        isLoaded: true,
        isSignedIn,
        userId: user?.id,
        getToken: async () => 'mock-dev-token',
        signOut: () => setIsSignedIn(false),
        signIn: () => setIsSignedIn(true),
      }}
    >
      {children}
    </MockAuthContext.Provider>
  );
};

export const AppAuthProvider = ({ children }) => {
  if (isClerkConfigured) {
    return (
      <RealClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
        {children}
      </RealClerkProvider>
    );
  }
  return <MockAuthProvider>{children}</MockAuthProvider>;
};

// Unified useUser hook
export const useUser = () => {
  if (isClerkConfigured) {
    return useRealUser();
  }
  const context = useContext(MockAuthContext);
  return {
    user: context?.isSignedIn ? context.user : null,
    isLoaded: true,
    isSignedIn: !!context?.isSignedIn,
  };
};

// Unified useAuth hook
export const useAuth = () => {
  if (isClerkConfigured) {
    return useRealAuth();
  }
  const context = useContext(MockAuthContext);
  return {
    isLoaded: true,
    isSignedIn: !!context?.isSignedIn,
    userId: context?.isSignedIn ? context.userId : null,
    getToken: context?.getToken || (async () => null),
  };
};

// Unified SignedIn component
export const SignedIn = ({ children }) => {
  if (isClerkConfigured) {
    return <RealSignedIn>{children}</RealSignedIn>;
  }
  const context = useContext(MockAuthContext);
  return context?.isSignedIn ? <>{children}</> : null;
};

// Unified SignedOut component
export const SignedOut = ({ children }) => {
  if (isClerkConfigured) {
    return <RealSignedOut>{children}</RealSignedOut>;
  }
  const context = useContext(MockAuthContext);
  return !context?.isSignedIn ? <>{children}</> : null;
};

// Unified SignInButton component
export const SignInButton = ({ children, mode }) => {
  if (isClerkConfigured) {
    return <RealSignInButton mode={mode}>{children}</RealSignInButton>;
  }
  const context = useContext(MockAuthContext);
  return (
    <span onClick={() => context?.signIn?.()} className="cursor-pointer">
      {children}
    </span>
  );
};

// Unified SignUpButton component
export const SignUpButton = ({ children, mode }) => {
  if (isClerkConfigured) {
    return <RealSignUpButton mode={mode}>{children}</RealSignUpButton>;
  }
  const context = useContext(MockAuthContext);
  return (
    <span onClick={() => context?.signIn?.()} className="cursor-pointer">
      {children}
    </span>
  );
};

// Unified UserButton component
export const UserButton = ({ afterSignOutUrl, appearance }) => {
  if (isClerkConfigured) {
    return <RealUserButton afterSignOutUrl={afterSignOutUrl} appearance={appearance} />;
  }
  const context = useContext(MockAuthContext);
  return (
    <div
      onClick={() => context?.signOut?.()}
      title="Click to sign out (Demo Mode)"
      className="w-9 h-9 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs cursor-pointer hover:opacity-80 transition-opacity ring-2 ring-indigo-500/50"
    >
      DD
    </div>
  );
};
