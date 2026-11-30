
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext(null);

const USERS_KEY = "shopsy-users";
const SESSION_KEY = "shopsy-current-user";

// =====================================
// LOCAL STORAGE HELPERS
// =====================================

const getStoredUsers = () => {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to read users:", error);
    return [];
  }
};

const getStoredSession = () => {
  try {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

// =====================================
// AUTH PROVIDER
// =====================================

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(getStoredUsers);

  const [user, setUser] = useState(() => {
    const session = getStoredSession();

    if (!session?.id) return null;

    const savedUsers = getStoredUsers();

    return (
      savedUsers.find((item) => item.id === session.id) || null
    );
  });

  const [loading, setLoading] = useState(false);

  // Simpan daftar pengguna
  useEffect(() => {
    localStorage.setItem(
      USERS_KEY,
      JSON.stringify(users)
    );
  }, [users]);

  // Simpan session pengguna
  useEffect(() => {
    if (user) {
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ id: user.id })
      );
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [user]);

  // =====================================
  // REGISTER
  // =====================================

  const signUp = async (data, emailArg, passwordArg) => {
    const name =
      typeof data === "object" ? data.name : data;

    const email =
      typeof data === "object" ? data.email : emailArg;

    const password =
      typeof data === "object" ? data.password : passwordArg;

    if (!name?.trim() || !email?.trim() || !password) {
      throw new Error("Please complete all required fields.");
    }

    if (password.length < 8) {
      throw new Error("Password must contain at least 8 characters.");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (item) => item.email === normalizedEmail
    );

    if (existingUser) {
      throw new Error("This email is already registered.");
    }

    const newUser = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now()),
      name: name.trim(),
      email: normalizedEmail,
      phone: "",
      password,
      emailVerified: false,
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);

    // Otomatis login setelah register
    setUser(newUser);

    return newUser;
  };

  // Alias untuk Register.jsx
  const register = signUp;

  // =====================================
  // LOGIN
  // =====================================

  const signIn = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const account = users.find(
      (item) =>
        item.email === normalizedEmail &&
        item.password === password
    );

    if (!account) {
      throw new Error("Email or password is incorrect.");
    }

    setUser(account);

    return account;
  };

  // Alias jika komponen menggunakan login()
  const login = signIn;

  // =====================================
  // EMAIL VERIFICATION - DEMO
  // =====================================

  const verifyEmail = () => {
    if (!user) {
      throw new Error("Please login first.");
    }

    const updatedUser = {
      ...user,
      emailVerified: true,
    };

    setUsers((prev) =>
      prev.map((item) =>
        item.id === user.id ? updatedUser : item
      )
    );

    setUser(updatedUser);

    return updatedUser;
  };

  // =====================================
  // LOGOUT
  // =====================================

  const signOut = () => {
    setUser(null);
  };

  const logout = signOut;

  // =====================================
  // UPDATE PROFILE
  // =====================================

  const updateProfile = ({ name, phone }) => {
    if (!user) {
      throw new Error("Please login first.");
    }

    if (!name?.trim()) {
      throw new Error("Name cannot be empty.");
    }

    const updatedUser = {
      ...user,
      name: name.trim(),
      phone: phone?.trim() || "",
    };

    setUsers((prev) =>
      prev.map((item) =>
        item.id === user.id ? updatedUser : item
      )
    );

    setUser(updatedUser);

    return updatedUser;
  };

  // =====================================
  // CHANGE PASSWORD
  // =====================================

  const changePassword = async (
    currentPassword,
    newPassword
  ) => {
    if (!user) {
      throw new Error("Please login first.");
    }

    if (user.password !== currentPassword) {
      throw new Error("Current password is incorrect.");
    }

    if (!newPassword || newPassword.length < 8) {
      throw new Error("New password must contain at least 8 characters.");
    }

    const updatedUser = {
      ...user,
      password: newPassword,
    };

    setUsers((prev) =>
      prev.map((item) =>
        item.id === user.id ? updatedUser : item
      )
    );

    setUser(updatedUser);

    return updatedUser;
  };

  // =====================================
  // FORGOT PASSWORD - DEMO
  // =====================================

  const resetPassword = async (email, newPassword) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!newPassword || newPassword.length < 8) {
      throw new Error("Password must contain at least 8 characters.");
    }

    const account = users.find(
      (item) => item.email === normalizedEmail
    );

    if (!account) {
      throw new Error("No account found with this email.");
    }

    const updatedUsers = users.map((item) =>
      item.id === account.id
        ? { ...item, password: newPassword }
        : item
    );

    setUsers(updatedUsers);

    if (user?.id === account.id) {
      setUser({
        ...user,
        password: newPassword,
      });
    }

    return true;
  };

  // =====================================
  // AUTH CONTEXT VALUE
  // =====================================

  const value = {
    user,
    users,
    loading,

    signUp,
    register,

    signIn,
    login,

    signOut,
    logout,

    verifyEmail,

    updateProfile,
    changePassword,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// =====================================
// CUSTOM AUTH HOOK
// =====================================

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
};
