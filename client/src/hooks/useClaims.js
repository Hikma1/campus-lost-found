import { useState, useEffect, useCallback } from 'react';
import api, { ApiError } from '../lib/api.js';

export function useMyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/claims/my');
      setClaims(data.data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load claims.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { claims, loading, error, refetch: fetch };
}

export function useItemClaims(itemId) {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    if (!itemId) return;
    setLoading(true);
    try {
      const { data } = await api.get(`/claims/items/${itemId}`);
      setClaims(data.data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load claims.');
    } finally {
      setLoading(false);
    }
  }, [itemId]);

  useEffect(() => { fetch(); }, [fetch]);

  return { claims, loading, error, refetch: fetch };
}
