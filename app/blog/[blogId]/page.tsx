// import axios from "axios"

import axios from "axios";
interface ITodo {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
}

export default async function Blog({params} : { params: Promise<{ blogId: string }>}){

    const blogId= (await params).blogId;
    const response = await axios.get<ITodo>(`https://jsonplaceholder.typicode.com/todos/${blogId}`)
    const todo = response.data

    return <div>
        title - {todo.title}
        <br />
        id - {todo.id}
        
    </div>
}