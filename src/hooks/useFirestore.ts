import { useState, useCallback } from 'react';
import { DocumentSnapshot } from 'firebase/firestore';
import {
  getUserProfile,
  updateUserProfile,
  searchUsers,
  PaginatedResult,
} from '../services/firebase';
import { UserProfile, SearchFilters } from '../types';

export function useUserProfile(uid: string | undefined) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!uid) return;

    setLoading(true);
    setError(null);

    try {
      const userProfile = await getUserProfile(uid);
      setProfile(userProfile);
    } catch (err) {
      setError('Failed to fetch profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [uid]);

  const updateProfile = useCallback(
    async (data: Partial<UserProfile>) => {
      if (!uid) return;

      setLoading(true);
      setError(null);

      try {
        await updateUserProfile(uid, data);
        setProfile((prev) => (prev ? { ...prev, ...data } : null));
      } catch (err) {
        setError('Failed to update profile');
        console.error(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [uid]
  );

  return { profile, loading, error, fetchProfile, updateProfile };
}

export function useSearch() {
  const [results, setResults] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastDoc, setLastDoc] = useState<DocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const search = useCallback(
    async (filters: SearchFilters, reset: boolean = true) => {
      setLoading(true);
      setError(null);

      try {
        const result: PaginatedResult<UserProfile> = await searchUsers(
          filters,
          12,
          reset ? undefined : lastDoc || undefined
        );

        if (reset) {
          setResults(result.data);
        } else {
          setResults((prev) => [...prev, ...result.data]);
        }

        setLastDoc(result.lastDoc);
        setHasMore(result.hasMore);
      } catch (err) {
        setError('Failed to search users');
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [lastDoc]
  );

  const loadMore = useCallback(
    async (filters: SearchFilters) => {
      if (!hasMore || loading) return;
      await search(filters, false);
    },
    [hasMore, loading, search]
  );

  const resetSearch = useCallback(() => {
    setResults([]);
    setLastDoc(null);
    setHasMore(true);
  }, []);

  return { results, loading, error, hasMore, search, loadMore, resetSearch };
}
