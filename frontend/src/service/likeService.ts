
import { AxiosResponse } from "axios";

import api from "@/interceptor/instance";
import { ILikes } from "@/interface/ILikes";
import { ParamValue } from "next/dist/server/request/params";

class LikeService{

    static async getLikes(id:ParamValue): Promise<AxiosResponse<ILikes>> {
        return await api.get(`/like/${id}`);
    }

    static async postLike(id:ParamValue): Promise<AxiosResponse<{ message: string, likes: number, user_liked: boolean }>> {
        return await api.post(`/like/${id}`);
    }
    static async deleteLike(id:ParamValue): Promise<AxiosResponse<{ message: string, likes: number, user_liked: boolean }>> {
        return await api.delete(`/like/${id}`);
    }

}

export {LikeService}