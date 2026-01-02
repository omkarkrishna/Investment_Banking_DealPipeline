// src/api/analyticsService.ts
import axios from './axios';

export type StageCount = {
  [key: string]: number;
};

export type AnalyticsResponse = {
  wonDeals: number;
  lostDeals: number;
  stageCount: StageCount;
  totalDealValue?: number;
  averageDealValue?: number;
};

const getAnalytics = async (): Promise<AnalyticsResponse> => {
  const res = await axios.get('/api/analytics');
  return res.data;
};

export default {
  getAnalytics,
};
