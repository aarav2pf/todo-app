import { useState } from 'react';

export function TodoCard(props) {
    const {todo, handleDeleteTodo, todoIndex, handleCompleteTodo, handleEditTodo} = props;

    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.input);

    return (  
        <div className="card todo-item">
            {isEditing ? (
                <input value={editValue} onChange={(e) => {
                    setEditValue(e.target.value);
                }}/>
            ) : (
                <p>{todo.input}</p>
            )}

            <div className="todo-buttons">
                <button onClick={() => {
                    handleCompleteTodo(todoIndex);
                }} disabled={todo.complete}>
                    <h6>Done</h6>
                </button>

                <button onClick={() => {
                    if (isEditing) {
                        handleEditTodo(todoIndex, editValue);
                        setIsEditing(false);
                    }
                    else {
                        setIsEditing(true);
                    }
                }}>
                    <h6>{isEditing ? 'Save' : 'Edit'}</h6>
                </button>

                <button onClick={() => {
                    handleDeleteTodo(todoIndex);
                }}>
                    <h6>Delete</h6>
                </button>
            </div>
        </div>
    )
}