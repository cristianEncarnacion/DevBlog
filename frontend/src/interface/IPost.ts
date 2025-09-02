export interface IPost{
   id?:number;
   title:string;
   tags:string;
   content:string;
   summary:string;
   user_id?:number;
   image:string | null;
   categoryId:string
   created_in?:string 
   likes?:number
   likes_count?:number
   comments_count?:number
   views_count?:number
   author?:string;
   category?:string
}

export interface IPostById{
    post:IPost
}

export interface IPosts{
    posts:IPost[]
}