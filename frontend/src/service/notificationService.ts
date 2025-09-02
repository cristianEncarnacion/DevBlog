import { AxiosResponse } from "axios";
import api from "@/interceptor/instance";

export interface INotification {
  id: number;
  user_id: number;
  actor_id: number;
  post_id?: number | null;
  comment_id?: number | null;
  type: string;
  description?: string | null;
  is_read: 0 | 1 | boolean;
  created_at: string;
  actor_name?: string;
  actor_lastname?: string;
}

export class NotificationService {
  static async getNotifications(): Promise<AxiosResponse<{notifications: INotification[]}>> {
    return await api.get('/notifications');
  }

  static async markRead(id: number): Promise<AxiosResponse<{ message: string }>> {
    return await api.post(`/notifications/read/${id}`);
  }

  static async markAllRead(): Promise<AxiosResponse<{ message: string }>> {
    return await api.post(`/notifications/read-all`);
  }

  static async getUnreadCount(): Promise<AxiosResponse<{unread: number}>> {
    return await api.get('/notifications/unread-count');
  }
}
