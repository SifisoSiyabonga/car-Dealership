import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { auth, db } from "../firebase.js";

// New accounts are always "buyer". To make someone an admin, open the
// Firebase console > Firestore > users > their document and set role to "admin".
// The security rules stop users from giving themselves the admin role.
export async function registerUser({ username, email, password, idNumber, mobileNumber }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: username });
  await setDoc(doc(db, "users", cred.user.uid), {
    username,
    email,
    idNumber,
    mobileNumber,
    role: "buyer",
    createdAt: serverTimestamp(),
  });
  return cred.user;
}

export async function loginUser(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export function logoutUser() {
  return signOut(auth);
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

// Turns Firebase error codes into messages a person can act on.
export function friendlyAuthError(error) {
  const messages = {
    "auth/email-already-in-use": "An account with that email already exists.",
    "auth/invalid-email": "That email address is not valid.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-credential": "Wrong email or password.",
    "auth/user-not-found": "Wrong email or password.",
    "auth/wrong-password": "Wrong email or password.",
    "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  };
  return messages[error?.code] || "Something went wrong. Please try again.";
}

// React hook: { user, profile, loading } for the signed-in person.
export function useAuth() {
  const [state, setState] = useState({ user: null, profile: null, loading: true });

  useEffect(() => {
    return onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setState({ user: null, profile: null, loading: false });
        return;
      }
      let profile = null;
      try {
        profile = await getUserProfile(user.uid);
      } catch (err) {
        console.error("Could not load user profile:", err);
      }
      setState({ user, profile, loading: false });
    });
  }, []);

  return state;
}
