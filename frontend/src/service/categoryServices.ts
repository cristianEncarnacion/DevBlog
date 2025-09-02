
import { AxiosResponse } from "axios";

import api from "@/interceptor/instance";
import { ICategories } from "@/interface/ICategories";

class CategoryService{

    static async getCategories(): Promise<AxiosResponse<ICategories>> {
        return await api.get("/categories");
    }

}

export {CategoryService}