// src/api/dealService.ts
import axios from './axios';

export type DealNote = {
  note: string;
  addedBy: string;
  addedAt: string;
};

export type DealActivity = {
  message: string;
  performedBy: string;
  timestamp: string;
};

export type Deal = {
  id: string;
  clientName: string;
  dealType: string;
  sector: string;
  stage: string;
  dealValue?: number;
  notes?: DealNote[];
  activities?: DealActivity[]; 
};

const getDeals = async (): Promise<Deal[]> => {
  const res = await axios.get('/api/deals');
  return res.data;
};

const getDealById = async (id: string): Promise<Deal> => {
  const res = await axios.get(`/api/deals/${id}`);
  return res.data;
};

const updateDealStage = async (id: string, stage: string) => {
  await axios.patch(`/api/deals/${id}/stage`, { stage });
};

const addDealNote = async (id: string, note: string) => {
  await axios.post(`/api/deals/${id}/notes`, { note });
};

const createDeal = async (payload: {
  clientName: string;
  dealType: string;
  sector: string;
}) => {
  await axios.post('/api/deals', payload);
};

const updateDeal = async (
  id: string,
  payload: {
    dealType: string;
    sector: string;
  }
) => {
  await axios.put(`/api/deals/${id}`, payload);
};

const updateDealValue = async (id: string, dealValue: number) => {
  await axios.patch(`/api/deals/${id}/value`, { dealValue });
};

const deleteDeal = async (id: string) => {
  await axios.delete(`/api/deals/${id}`);
};

export default {
  getDeals,
  getDealById,
  updateDealStage,
  addDealNote,
  createDeal,
  updateDeal,
  updateDealValue,
  deleteDeal,
};
