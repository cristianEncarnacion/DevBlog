
import { AxiosResponse } from "axios";

import api from "@/interceptor/instance";
import { IUser } from "@/interface/IUser";

class UserService{

    static async changePassword(data: { email: string; password: string }): Promise<AxiosResponse> {
        // POST to /change-password or similar endpoint
        return await api.post("/change-password", data);
    }

    static async login(user: IUser): Promise<AxiosResponse> {
        return await api.post("/login", user);
    }

    static async register(user: IUser): Promise<AxiosResponse> {
        return await api.post("/register", user);
    }

    static async updateUser(data: Partial<IUser> & { password?: string; newPassword?: string }): Promise<AxiosResponse> {
        return await api.put("/update", data);
    }
    
    static async getUser(): Promise<AxiosResponse> {
        return await api.get("/user");
    }

}

export {UserService}