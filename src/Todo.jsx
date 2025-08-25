import { useState } from 'react';

function TodoApp() {
  const [tasks, setTasks] = useState([]);//starts with empty array
  const [input, setInput] = useState('');//starts with empty string

  const addTask = () => {
    if (input.trim() !== '') {
      setTasks([...tasks, input]); //(...) spread operator - adds input to the task (append)
      setInput(''); //clear the input
    }
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>📝 Todo List</h2>
      <input
        type="text"
        placeholder="Add a task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.map((task, index) => (
          <li key={index}>
            {task} <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
