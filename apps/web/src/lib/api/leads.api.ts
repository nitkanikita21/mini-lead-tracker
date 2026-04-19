import { AxiosRequestConfig } from "axios";
import api from "./api";
import { PaginatedResponse } from "@/types/pagination";
import { Lead } from "@/types";

export const getLeads = async (params?: any) => {
  const res = await api.get<PaginatedResponse<Lead>>("/leads", { params });
  return res.data;
};

export const getLead = async (id: string) => {
  const res = await api.get<Lead>(`/leads/${id}`);
  return res.data;
};

export const createLead = async (data: any) => {
  const res = await api.post("/leads", data);
  return res.data;
};

export const updateLead = async (id: string, data: any) => {
  const res = await api.patch(`/leads/${id}`, data);
  return res.data;
};

export const deleteLead = async (id: string) => {
  await api.delete(`/leads/${id}`);
};
