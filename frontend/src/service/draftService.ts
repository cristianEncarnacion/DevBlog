import { AxiosResponse } from "axios";
import api from "@/interceptor/instance";

export interface IDraft {
  id?: number;
  title: string;
  tags?: string;
  summary?: string;
  content?: string;
  categoryId: number;
  user_id?: number;
  image?: string;
  created_in?: string;
}

class DraftService {
  static async createDraft(data: unknown): Promise<AxiosResponse<{ message: string; draft: IDraft }>> {
    return await api.post("/drafts", data);
  }

  static async getMyDrafts(): Promise<AxiosResponse<{ drafts: IDraft[] }>> {
    return await api.get("/drafts");
  }

  static async getDraftById(id: string): Promise<AxiosResponse<{ draft: IDraft }>> {
    return await api.get(`/drafts/${id}`);
  }

  static async updateDraft(id: string, data: unknown): Promise<AxiosResponse<{ message: string; draft: IDraft }>> {
    return await api.put(`/drafts/${id}`, data);
  }

  static async publishDraft(id: string): Promise<AxiosResponse<{ message: string }>> {
    return await api.post(`/drafts/${id}/publish`);
  }

  static async deleteDraft(id: string): Promise<AxiosResponse<{ message: string }>> {
    return await api.delete(`/drafts/${id}`);
  }
}

export { DraftService };
