import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "olubukola-art:liked-artworks";

function readLikedIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function writeLikedIds(ids: Set<string>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // localStorage unavailable (private browsing, quota exceeded, etc.) —
    // liking still works for the session, it just won't persist.
  }
}

/**
 * Tracks "liked" artwork ids in localStorage so favorites persist across
 * visits without needing an account/backend. State starts empty on both
 * the server and the first client render to avoid SSR/hydration
 * mismatches, then syncs from localStorage right after mount.
 */
export function useLikedArtworks() {
  const [liked, setLiked] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setLiked(readLikedIds());
  }, []);

  const toggleLike = useCallback((id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      writeLikedIds(next);
      return next;
    });
  }, []);

  const isLiked = useCallback((id: string) => liked.has(id), [liked]);

  return { isLiked, toggleLike };
}
