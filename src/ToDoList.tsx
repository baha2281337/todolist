import { useState } from 'react';

export default function ToDoList() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [input, setInput] = useState<string>('');

  const addTask = () => {
    if (input.trim() !== '') {
      setTasks([...tasks, input]);
      setInput('');
    }
  };

  const deleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value);

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h2>Мой ToDoList</h2>
      <input
        type="text"
        value={input}
        onChange={handleInput}
        placeholder="Новая задача"
      />
      <button onClick={addTask}>Добавить</button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task} <button onClick={() => deleteTask(index)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}