import axios from 'axios';
import { TEAMS, getTeamBySlug } from '@/data/teams';
import { ALL_PLAYERS, getPlayerBySlug } from '@/data/players';
import { MATCHES, getMatchById } from '@/data/matches';
import { SEASON_LEADERS, TOP_RUN_SCORERS, TOP_WICKET_TAKERS } from '@/data/stats';
import { VIDEOS } from '@/data/videos';
import { NEWS_ARTICLES, getArticleBySlug } from '@/data/news';
import type { Match, NewsArticle, Player, Team, VideoItem } from '@/types';

/**
 * Full-stack API integration layer.
 * Connects to the Express + PostgreSQL backend when VITE_API_BASE_URL is configured,
 * and gracefully falls back to verified local datasets if the backend is offline.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;

export const apiClient = axios.create({
  baseURL: API_BASE_URL || '/api',
  timeout: 8000,
});

const USE_REMOTE_API = Boolean(API_BASE_URL);

export const arenaApi = {
  async getHealth(): Promise<{ status: string; source: string } | null> {
    try {
      const { data } = await apiClient.get('/health');
      return data as { status: string; source: string };
    } catch {
      return null;
    }
  },

  async getTeams(): Promise<Team[]> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<Team[]>('/teams');
        return data;
      } catch {
        return TEAMS;
      }
    }
    return TEAMS;
  },

  async getTeamBySlug(slug: string): Promise<Team | undefined> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<Team>(`/teams/${slug}`);
        return data;
      } catch {
        return getTeamBySlug(slug);
      }
    }
    return getTeamBySlug(slug);
  },

  async getPlayers(params?: {
    team?: string;
    role?: string;
    nationality?: string;
    search?: string;
  }): Promise<Player[]> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<Player[]>('/players', { params });
        return data;
      } catch {
        return ALL_PLAYERS;
      }
    }
    return ALL_PLAYERS;
  },

  async getPlayerBySlug(slug: string): Promise<Player | undefined> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<Player>(`/players/${slug}`);
        return data;
      } catch {
        return getPlayerBySlug(slug);
      }
    }
    return getPlayerBySlug(slug);
  },

  async getMatches(params?: {
    season?: number;
    team?: string;
    status?: string;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<Match[]> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<{ total: number; items: Match[] }>('/matches', {
          params,
        });
        return data.items;
      } catch {
        return MATCHES;
      }
    }
    return MATCHES;
  },

  async getMatchById(id: string): Promise<Match | undefined> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<Match>(`/matches/${id}`);
        return data;
      } catch {
        return getMatchById(id);
      }
    }
    return getMatchById(id);
  },

  async getStats(season?: number) {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get('/stats', { params: season ? { season } : undefined });
        return data;
      } catch {
        return {
          leaders: SEASON_LEADERS,
          runScorers: TOP_RUN_SCORERS,
          wicketTakers: TOP_WICKET_TAKERS,
        };
      }
    }
    return {
      leaders: SEASON_LEADERS,
      runScorers: TOP_RUN_SCORERS,
      wicketTakers: TOP_WICKET_TAKERS,
    };
  },

  async getVideos(category?: string): Promise<VideoItem[]> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<VideoItem[]>('/videos', {
          params: category ? { category } : undefined,
        });
        return data;
      } catch {
        return VIDEOS;
      }
    }
    return VIDEOS;
  },

  async getNews(params?: { category?: string; search?: string }): Promise<NewsArticle[]> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<NewsArticle[]>('/news', { params });
        return data;
      } catch {
        return NEWS_ARTICLES;
      }
    }
    return NEWS_ARTICLES;
  },

  async getNewsBySlug(slug: string): Promise<NewsArticle | undefined> {
    if (USE_REMOTE_API) {
      try {
        const { data } = await apiClient.get<NewsArticle>(`/news/${slug}`);
        return data;
      } catch {
        return getArticleBySlug(slug);
      }
    }
    return getArticleBySlug(slug);
  },
};
