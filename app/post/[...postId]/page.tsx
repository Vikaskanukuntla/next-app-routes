// import axios from "axios"

import axios from "axios";
interface ITodo {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
}

export default async function Blog({params} : { params: Promise<{ postId: string }>}){

    const blogId= (await params).postId;
   
    return <div>
        {JSON.stringify(blogId)}
        
    </div>
}