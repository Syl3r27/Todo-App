import {useState} from 'react'
import { useTodo } from '../context/Index';

function TodoForm() {
    
    const [todo,setTodo] = useState("")
    const {addTodo} = useTodo()

    const add = (e) =>{
        e.preventDefault()
        if (!todo) return 

        addTodo({todo , completed : false})
        setTodo("")
    }

    return (
        <form onSubmit={add} className="flex">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-xl px-3 outline-none duration-150 bg-white/20 py-1.5"
                value = {todo}
                onChange={(e)=>setTodo(e.target.value)}
            />
            <button type="submit" className="rounded-xl mx-2 px-4 py-1 bg-amber-500 text-white shrink-0 cursor-pointer hover:bg-amber-600">
                Add
            </button>
        </form>
    );
}

export default TodoForm;



