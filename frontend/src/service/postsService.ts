

import { AxiosResponse } from "axios";

import api from "@/interceptor/instance";
import { IPost, IPostById } from "@/interface/IPost";
import { ParamValue } from "next/dist/server/request/params";

class PostsService{

	static async getGlobalStats(): Promise<AxiosResponse> {
		return await api.get("/stats/global");
	}

	static async getPosts():Promise<AxiosResponse> {
		return await api.get("/posts")
	}

			static async createPost(data: unknown):Promise<AxiosResponse> {
				return await api.post("/createPost", data);
			}

	static async getPostById(id:ParamValue):Promise<AxiosResponse<IPostById>>{
		return await api.get(`/posts/${id}`)
	}

    static async like(id:ParamValue):Promise<AxiosResponse<IPostById>>{
		return await api.post(`/like/${id}`)
	}

	static async registerView(id: ParamValue): Promise<AxiosResponse>{
		return await api.post(`/posts/${id}/view`)
	}

	static async getTopPosts(): Promise<AxiosResponse> {
		return await api.get(`/posts-top`)
	}

			static async updatePost(id: ParamValue, data: unknown): Promise<AxiosResponse> {
				return await api.put(`/posts/${id}`, data);
			}

	static async deletePost(id: ParamValue): Promise<AxiosResponse>{
		return await api.delete(`/posts/${id}`)
	}

	static async getMyPosts(): Promise<AxiosResponse>{
		return await api.get(`/my-posts`)
	}
}

export {PostsService}