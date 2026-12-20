import { useState, useEffect, useCallback } from 'react';
import api, { ApiError } from '../lib/api.js';

export function useItems(params = {}) {
  const [items,      setItems]      = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);

  const paramsKey = JSON.stringify(params);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams(
        Object.fromEntries(Object.entries(params).filter(([, v]) => v != null && v !== ''))
      ).toString();
      const { data } = await api.get(`/items${query ? `?${query}` : ''}`);
      setItems(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load items.');
    } finally {
      setLoading(false);
    }
  }, [paramsKey]); // eslint-disable-line

  useEffect(() => { fetch(); }, [fetch]);

  return { items, pagination, loading, error, refetch: fetch };
}

export function useItem(id) {
  const [item,    setItem]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.get(`/items/${id}`)
      .then(({ data }) => setItem(data.data))
      .catch((err) => setError(err instanceof ApiError ? err.message : 'Failed to load item.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { item, loading, error };
}

// Public stats for landing page
export function useLandingStats() {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/items/landing-stats')
      .then(({ data }) => setStats(data.data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading };
}

export function useMyItems() {
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/items/my');
      setItems(data.data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load your items.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);
  return { items, loading, error, refetch: fetch };
}
