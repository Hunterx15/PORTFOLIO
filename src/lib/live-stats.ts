import { useQuery } from "@tanstack/react-query";
import { PROFILE } from "./portfolio-data";

const STALE = 1000 * 60 * 60 * 2; // 2h

export type LeetStats = {
  rating: number | null;
  solved: number | null;
  ranking: number | null;
};

export function useLeetCode() {
  return useQuery<LeetStats>({
    queryKey: ["leetcode", PROFILE.leetcode],
    staleTime: STALE,
    queryFn: async () => {
      const [contest, profile] = await Promise.allSettled([
        fetch(`https://alfa-leetcode-api.onrender.com/${PROFILE.leetcode}/contest`).then((r) => r.json()),
        fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${PROFILE.leetcode}`).then((r) => r.json()),
      ]);
      const rating =
        contest.status === "fulfilled" && contest.value?.contestRating
          ? Math.round(contest.value.contestRating)
          : null;
      const solved =
        profile.status === "fulfilled" && profile.value?.totalSolved
          ? profile.value.totalSolved
          : null;
      const ranking =
        profile.status === "fulfilled" && profile.value?.ranking
          ? profile.value.ranking
          : null;
      return { rating, solved, ranking };
    },
    retry: 1,
  });
}

export type CFStats = { rating: number | null; maxRating: number | null; rank: string | null };
export function useCodeforces() {
  return useQuery<CFStats>({
    queryKey: ["codeforces", PROFILE.codeforces],
    staleTime: STALE,
    queryFn: async () => {
      const res = await fetch(
        `https://codeforces.com/api/user.info?handles=${PROFILE.codeforces}`
      ).then((r) => r.json());
      const u = res?.result?.[0];
      if (!u) return { rating: null, maxRating: null, rank: null };
      return {
        rating: u.rating ?? null,
        maxRating: u.maxRating ?? null,
        rank: u.rank ?? null,
      };
    },
    retry: 1,
  });
}

export type GithubStats = {
  repos: number | null;
  followers: number | null;
  stars: number | null;
};
export function useGithub() {
  return useQuery<GithubStats>({
    queryKey: ["github", PROFILE.github],
    staleTime: STALE,
    queryFn: async () => {
      const [user, repos] = await Promise.all([
        fetch(`https://api.github.com/users/${PROFILE.github}`).then((r) => r.json()),
        fetch(`https://api.github.com/users/${PROFILE.github}/repos?per_page=100&sort=updated`).then((r) => r.json()),
      ]);
      const stars = Array.isArray(repos)
        ? repos.reduce((s: number, r: { stargazers_count?: number }) => s + (r.stargazers_count ?? 0), 0)
        : null;
      return {
        repos: user?.public_repos ?? null,
        followers: user?.followers ?? null,
        stars,
      };
    },
    retry: 1,
  });
}

export type GithubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};
export function useGithubRepos() {
  return useQuery<GithubRepo[]>({
    queryKey: ["github-repos", PROFILE.github],
    staleTime: STALE,
    queryFn: async () => {
      const res = await fetch(
        `https://api.github.com/users/${PROFILE.github}/repos?per_page=100&sort=updated`
      );
      if (!res.ok) return [];
      const data: GithubRepo[] = await res.json();
      return [...data]
        .sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.updated_at) - +new Date(a.updated_at))
        .slice(0, 6);
    },
    retry: 1,
  });
}
