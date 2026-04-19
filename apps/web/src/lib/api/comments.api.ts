import api from "./api"

export const getComments = async (leadId: string) => {
  const res = await api.get<Comment[]>(`/api/leads/${leadId}/comments`)
  return res.data
}

export const createComment = async (leadId: string, text: string) => {
  const res = await api.post(`/api/leads/${leadId}/comments`, { text })
  return res.data
}