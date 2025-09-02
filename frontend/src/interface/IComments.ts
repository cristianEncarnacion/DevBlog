
export interface IComment{
    id:number
    name:string
    lastname:string
    content:string
    created_at:string
    user_liked:number
    likes_count:number
}
export interface IComments{
comments:IComment[]
}

