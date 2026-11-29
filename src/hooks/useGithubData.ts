import { useEffect, useState } from 'react';
import { fallbackRepos, githubSnapshot, githubUsername } from '../data/github';
import type { RepoHighlight } from '../data/types';

export interface GithubData {
  source: 'live' | 'snapshot';
  publicRepos: number;
  followers: number;
  memberSince: number;
  repos: RepoHighlight[];
  languages: { name: string; count: number }[];
}

const CACHE_KEY = 'gh-data-v1';

function languagesFrom(repos: { language: string }[]) {
  const counts = new Map<string, number>();
  repos.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1));
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

const snapshot: GithubData = {
  source: 'snapshot',
  publicRepos: githubSnapshot.publicRepos,
  followers: githubSnapshot.followers,
  memberSince: githubSnapshot.memberSince,
  repos: fallbackRepos,
  languages: languagesFrom(fallbackRepos),
};

interface ApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  fork: boolean;
  pushed_at: string;
}

/**
 * Loads public profile data from the unauthenticated GitHub REST API (no tokens).
 * Falls back to a static snapshot if the request fails or is rate-limited.
 */
export function useGithubData(enabled: boolean): GithubData {
  const [data, setData] = useState<GithubData>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      return cached ? (JSON.parse(cached) as GithubData) : snapshot;
    } catch {
      return snapshot;
    }
  });

  useEffect(() => {
    if (!enabled || data.source === 'live') return;
    const ctrl = new AbortController();
    (async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${githubUsername}`, { signal: ctrl.signal }),
          fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal }),
        ]);
        if (!uRes.ok || !rRes.ok) return;
        const user = await uRes.json();
        const repos = ((await rRes.json()) as ApiRepo[]).filter((r) => !r.fork);
        const top = [...repos]
          .sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.pushed_at) - +new Date(a.pushed_at))
          .slice(0, 6)
          .map<RepoHighlight>((r) => ({
            name: r.name,
            description: r.description ?? 'No description provided.',
            language: r.language ?? '—',
            stars: r.stargazers_count,
            url: r.html_url,
          }));
        const next: GithubData = {
          source: 'live',
          publicRepos: user.public_repos,
          followers: user.followers,
          memberSince: new Date(user.created_at).getFullYear(),
          repos: top,
          languages: languagesFrom(repos.map((r) => ({ language: r.language ?? '' }))),
        };
        setData(next);
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(next));
      } catch {
        /* keep snapshot */
      }
    })();
    return () => ctrl.abort();
  }, [enabled, data.source]);

  return data;
}
