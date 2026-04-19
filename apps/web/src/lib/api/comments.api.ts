import api from "./api";
import { LeadComment } from "@/types";

export const getComments = async (leadId: string) => {
  const res = await api.get<LeadComment[]>(`/leads/${leadId}/comments`);
  return res.data;
};

export const createComment = async (leadId: string, text: string) => {
  const res = await api.post<LeadComment>(`/leads/${leadId}/comments`, { text });
  return res.data;
};
