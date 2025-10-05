import React, { useEffect, useState } from "react";

export default function TodosPage() {
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState("");
    const [loading, setLoading] = useState(false);

    // --- Асинхронная загрузка списка ---
    useEffect(() => {
        async function fetchTodos() {
            setLoading(true);
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
                const data = await res.json();
                setTodos(data);
            } catch (error) {
                console.error("Ошибка при загрузке задач:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchTodos();
    }, []);

    // --- Добавление новой задачи ---
    const addTodo = () => {
        if (!newTodo.trim()) return;
        const newItem = { id: Date.now(), title: newTodo, completed: false };
        setTodos([...todos, newItem]);
        setNewTodo("");
    };

    // --- Отметить выполненной ---
    const toggleTodo = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    return (
        <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
            <h2>📝 Список задач</h2>

            {loading && <p>Загрузка...</p>}

            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="Новая задача"
                    style={{ flex: 1, padding: "8px" }}
                />
                <button onClick={addTodo}>Добавить</button>
            </div>

            <ul style={{ listStyle: "none", padding: 0 }}>
                {todos.map((todo) => (
                    <li key={todo.id} style={{ marginBottom: "8px" }}>
                        <label style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo.id)}
                                style={{ marginRight: "8px" }}
                            />
                            {todo.title}
                        </label>
                    </li>
                ))}
            </ul>
        </div>
    );
}
