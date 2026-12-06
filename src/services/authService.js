// Authentication & Database Service Layer for Memory Assistant for MCI

import { initialPatientProfile, initialCaretakerProfile } from '../data/initialData';

const USERS_DB_KEY = 'mci_users_db';
const SESSION_KEY = 'mci_active_session';

// Pre-seeded Registered Accounts in Database
const initialUsersDatabase = [
  {
    id: "usr-p1",
    email: initialPatientProfile.email,
    password: "Patient123!",
    name: initialPatientProfile.name,
    role: "patient",
    avatar: initialPatientProfile.avatar,
    createdAt: "2026-01-01"
  },
  {
    id: "usr-c1",
    email: initialCaretakerProfile.email,
    password: "Doctor123!",
    name: initialCaretakerProfile.name,
    role: "caretaker",
    avatar: initialCaretakerProfile.avatar,
    createdAt: "2026-01-01"
  }
];

// Helper to get persistent user DB
export const getUsersDB = () => {
  const saved = localStorage.getItem(USERS_DB_KEY);
  if (!saved) {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(initialUsersDatabase));
    return initialUsersDatabase;
  }
  try {
    return JSON.parse(saved);
  } catch (e) {
    return initialUsersDatabase;
  }
};

// Helper to save user DB
export const saveUsersDB = (db) => {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
};

export const syncUserProfileEmail = ({ role, profile }) => {
  if (!profile || !role) return;

  const db = getUsersDB();
  const targetUser = db.find(user => user.role === role);

  if (!targetUser) return;

  const nextUser = {
    ...targetUser,
    email: String(profile.email || '').trim(),
    name: profile.name || targetUser.name,
    avatar: profile.avatar || targetUser.avatar
  };

  const updatedDb = db.map(user => user.role === role ? nextUser : user);
  saveUsersDB(updatedDb);

  const session = localStorage.getItem(SESSION_KEY);
  if (session) {
    try {
      const parsed = JSON.parse(session);
      if (parsed?.user?.role === role) {
        parsed.user = { ...parsed.user, ...nextUser };
        localStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
      }
    } catch (error) {
      console.warn('Failed to sync active session profile email.', error);
    }
  }
};

// Email RFC standard validation regex
export const isValidEmailFormat = (email) => {
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return pattern.test(String(email).trim());
};

/**
 * Authenticates user credentials against the persistent database.
 * Returns field-level errors if validation fails.
 */
export const authenticateCredentials = (email, password, preferredRole) => {
  const trimmedEmail = String(email || '').trim().toLowerCase();
  const trimmedPassword = String(password || '').trim();

  // 1. Check for empty fields
  if (!trimmedEmail && !trimmedPassword) {
    return {
      success: false,
      field: 'general',
      message: 'Please enter your email and password.'
    };
  }

  if (!trimmedEmail) {
    return {
      success: false,
      field: 'email',
      message: 'Please enter your email address.'
    };
  }

  if (!trimmedPassword) {
    return {
      success: false,
      field: 'password',
      message: 'Please enter your password.'
    };
  }

  // 2. Validate email format
  if (!isValidEmailFormat(trimmedEmail)) {
    return {
      success: false,
      field: 'email',
      message: 'Please enter a valid email address.'
    };
  }

  // 3. Query Database for user record
  const db = getUsersDB();
  const userRecord = db.find(u => u.email.toLowerCase() === trimmedEmail);

  // 4. Validate user existence in registered accounts database
  if (!userRecord) {
    return {
      success: false,
      field: 'email',
      message: 'Invalid email or username. Please check your credentials.'
    };
  }

  // 5. Validate password match
  if (userRecord.password !== trimmedPassword) {
    return {
      success: false,
      field: 'password',
      message: 'Incorrect password. Please try again.'
    };
  }

  // 6. Create Session Token for authenticated user
  const sessionToken = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const sessionData = {
    token: sessionToken,
    user: userRecord,
    loginTime: new Date().toISOString()
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));

  return {
    success: true,
    user: userRecord,
    token: sessionToken
  };
};

/**
 * Registers a new user into the database.
 */
export const registerNewUser = ({ name, email, password, role }) => {
  const trimmedName = String(name || '').trim();
  const trimmedEmail = String(email || '').trim();
  const trimmedPassword = String(password || '').trim();

  if (!trimmedName) {
    return { success: false, field: 'name', message: 'Please enter your full name.' };
  }

  if (!trimmedEmail || !isValidEmailFormat(trimmedEmail)) {
    return { success: false, field: 'email', message: 'Please enter a valid email address.' };
  }

  if (!trimmedPassword || trimmedPassword.length < 6) {
    return { success: false, field: 'password', message: 'Password must be at least 6 characters long.' };
  }

  const db = getUsersDB();
  const existing = db.find(u => u.email.toLowerCase() === trimmedEmail.toLowerCase());

  if (existing) {
    return { success: false, field: 'email', message: 'An account with this email address already exists. Please log in.' };
  }

  const newUser = {
    id: `usr-${Date.now()}`,
    email: trimmedEmail,
    password: trimmedPassword,
    name: trimmedName,
    role: role || 'patient',
    avatar: role === 'patient' ? initialPatientProfile.avatar : initialCaretakerProfile.avatar,
    createdAt: new Date().toISOString().split('T')[0]
  };

  db.push(newUser);
  saveUsersDB(db);

  return { success: true, user: newUser };
};

/**
 * Retrieves current active session from localStorage.
 */
export const getActiveSession = () => {
  const saved = localStorage.getItem(SESSION_KEY);
  if (!saved) return null;
  try {
    const session = JSON.parse(saved);
    // Check session user against DB
    const db = getUsersDB();
    const current = db.find(u => u.id === session.user.id);
    if (!current) return null;
    return { ...session, user: current };
  } catch (e) {
    return null;
  }
};

/**
 * Destroys active authenticated session.
 */
export const clearActiveSession = () => {
  localStorage.removeItem(SESSION_KEY);
};
