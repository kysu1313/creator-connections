import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  startAfter,
  DocumentSnapshot,
  QueryConstraint,
} from 'firebase/firestore';
import { UserProfile, SearchFilters } from '../types';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
};

export const signOut = async () => {
  await firebaseSignOut(auth);
};

export const onAuthChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

export const createUserProfile = async (user: User): Promise<UserProfile> => {
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    const newProfile = {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || '',
      photoURL: user.photoURL || null,
      bio: '',
      role: null,
      skills: [],
      interests: [],
      socialLinks: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await setDoc(userRef, newProfile);
    return newProfile as unknown as UserProfile;
  }

  return userSnap.data() as UserProfile;
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    return userSnap.data() as UserProfile;
  }

  return null;
};

export const updateUserProfile = async (
  uid: string,
  data: Partial<UserProfile>
): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  // Filter out undefined values - Firestore doesn't accept them
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined)
  );
  await updateDoc(userRef, {
    ...cleanData,
    updatedAt: new Date(),
  });
};

export interface PaginatedResult<T> {
  data: T[];
  lastDoc: DocumentSnapshot | null;
  hasMore: boolean;
}

export const searchUsers = async (
  filters: SearchFilters,
  pageSize: number = 12,
  lastDocument?: DocumentSnapshot
): Promise<PaginatedResult<UserProfile>> => {
  const usersRef = collection(db, 'users');
  const constraints: QueryConstraint[] = [];

  // Simple query without composite index requirement
  constraints.push(limit(pageSize + 1));

  if (lastDocument) {
    constraints.push(startAfter(lastDocument));
  }

  const q = query(usersRef, ...constraints);
  const querySnapshot = await getDocs(q);

  const users: UserProfile[] = [];
  let lastDoc: DocumentSnapshot | null = null;
  let index = 0;

  querySnapshot.forEach((doc) => {
    if (index < pageSize) {
      users.push(doc.data() as UserProfile);
      lastDoc = doc;
    }
    index++;
  });

  const hasMore = querySnapshot.size > pageSize;

  let filteredUsers = users;

  // Filter by role client-side
  if (filters.role && filters.role !== 'all') {
    filteredUsers = filteredUsers.filter((user) => user.role === filters.role);
  }

  if (filters.query) {
    const searchLower = filters.query.toLowerCase();
    filteredUsers = filteredUsers.filter(
      (user) =>
        user.displayName?.toLowerCase().includes(searchLower) ||
        user.bio?.toLowerCase().includes(searchLower)
    );
  }

  if (filters.skills && filters.skills.length > 0) {
    filteredUsers = filteredUsers.filter((user) =>
      filters.skills!.some((skill) =>
        user.skills.map((s) => s.toLowerCase()).includes(skill.toLowerCase())
      )
    );
  }

  if (filters.interests && filters.interests.length > 0) {
    filteredUsers = filteredUsers.filter((user) =>
      filters.interests!.some((interest) =>
        user.interests.map((i) => i.toLowerCase()).includes(interest.toLowerCase())
      )
    );
  }

  return {
    data: filteredUsers,
    lastDoc,
    hasMore,
  };
};
