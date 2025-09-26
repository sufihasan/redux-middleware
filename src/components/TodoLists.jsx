import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, fetchTodos, removeTodo, toggleTodo } from '../redux/features/todos/todoSlice';

const TodoLists = () => {
    const { items, loading, error } = useSelector(state => state.todos);
    // const todo1 = useSelector(state => state.todos);
    // here todos is come from store
    // console.log(todo1);
    const dispatch = useDispatch();
    const [text, setText] = useState('');


    useEffect(() => {
        dispatch(fetchTodos())
    }, [dispatch])

    const handleAddTodo = () => {
        if (text) {
            dispatch(addTodo(text));
            setText('');
        }

    }

    console.log(items);

    if (loading) {
        return <div>Loading</div>
    }

    if (error) {
        return <div>Error: {error}</div>
    }


    return (
        <div className='flex flex-col items-center mt-40 space-y-4'>
            <h2 className='text-xl font-bold'>Todo List App with redux middle ware</h2>
            <div className='space-x-4'>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder='add a task'
                    className='border  px-4 py-2 rounded' />
                <button onClick={handleAddTodo} className='bg-green-500 hover:bg-green-700 px-4 py-2 text-white rounded'>Add Task</button>
            </div>
            <ul >
                {
                    items.map((todo) => <li className='space-x-3' key={todo.id}>
                        <span
                            onClick={() => dispatch(toggleTodo(todo.id))}
                            className={`${todo.completed ? 'line-through text-gray-300' : ''}`}>
                            {todo.title || todo.text}</span>

                        <button onClick={() => dispatch(removeTodo(todo.id))} className='text-red-500 hover:underline'>Remove</button>
                    </li>)
                }
            </ul>
        </div>
    )
}

export default TodoLists