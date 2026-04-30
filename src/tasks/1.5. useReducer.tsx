import { useReducer, useState } from "react";
import "./styles.css";

interface Todo {
    id: number
    text: string
    done: boolean
};

type Action = { type: "ADD_TODO", text: string } | { type: "TOGGLE_TODO", id: number } | { type: "DELETE_TODO", id: number };

interface State {
    todos: Todo[],
    nextId: number
}

const initialState: State = {
    todos: [],
    nextId: 1
}

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "ADD_TODO":
            return {
                ...state,
                todos: [...state.todos, { id: state.nextId, text: action.text, done: false }],
                nextId: state.nextId + 1
            };
        case "TOGGLE_TODO":
            return {
                ...state,
                todos: state.todos.map(item => item.id === action.id ? { ...item, done: !item.done } : item)
            }
        case "DELETE_TODO":
            return {
                ...state,
                todos: state.todos.filter(item => item.id !== action.id)
            }

        default:
            return state;
    }
}

const UseReducerExample = () => {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [input, setInput] = useState("");

    const handleAdd = () => {
        const trimmed = input.trim();
        if (!trimmed) return;
        setInput('');
        dispatch({ type: 'ADD_TODO', text: trimmed });
    }

    return (
        <div className="todo">
            <h2 className="todo__title">1.5. useReducer — Todo List</h2>
            <div className="todo__wrapper">
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    id="todo-text"
                    name="todo-text"
                    className="todo__input"
                    placeholder="Новая задача..."
                />
                <button type="button" className="btn" onClick={handleAdd}>Добавить</button>
            </div>
            <ul className="todo__list">
                {state.todos.map(item =>
                    <li className="todo__list-item" key={item.id}>
                        <input
                            type="checkbox"
                            onChange={() => dispatch({ type: "TOGGLE_TODO", id: item.id })}
                            checked={item.done}
                            id={`inp_${item.id}`}
                        />
                        <label htmlFor="" className="todo__text">{item.text}</label>
                        <button onClick={() => dispatch({ type: "DELETE_TODO", id: item.id })} type="button" className="todo__btn">✕</button>
                    </li>
                )}
            </ul>
        </div>
    )
}

export default UseReducerExample;