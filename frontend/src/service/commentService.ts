
import { AxiosResponse } from "axios";

import api from "@/interceptor/instance";
import { ParamValue } from "next/dist/server/request/params";
import { IComments } from "@/interface/IComments";
import { ILikes } from "@/interface/ILikes";

class CommentService{

    static async getCommentsByPost(id:ParamValue): Promise<AxiosResponse<IComments>> {
        return await api.get(`/comment/${id}`);
    }

    static async postComment(id:ParamValue, content:string): Promise<AxiosResponse> {
        return await api.post(`/comment/${id}`, { content });
    }
    static async likeComment(id:number): Promise<AxiosResponse<ILikes>> {
        return await api.post(`/likecomment`,{id});
    }
    static async deleteLikeComment(id:number): Promise<AxiosResponse> {
        return await api.delete(`/likecomment/${id}`);
    }

    // Responder a un comentario
    static async replyToComment(postId: ParamValue, commentId: number, content: string): Promise<AxiosResponse> {
        return await api.post(`/comment/${postId}/reply/${commentId}`, { content });
    }

    // Obtener respuestas de un comentario
    static async getReplies(commentId: number): Promise<AxiosResponse<{replies: IComments["comments"]}>> {
        return await api.get(`/comment/replies/${commentId}`);
    }

    static async updateComment(id: number, content: string): Promise<AxiosResponse>{
        return await api.put(`/comment/${id}`, { content })
    }

    static async deleteComment(id: number): Promise<AxiosResponse>{
        return await api.delete(`/comment/${id}`)
    }

}

export {CommentService}