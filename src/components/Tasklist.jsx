import { useState, useEffect } from "react";
import Task from "./Task";
import "./TaskList.css";

function TaskList() {

 const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [
        { text: "Learn React", completed: false },
        { text: "Practice Javascript", completed: false },
        { text: "Build a project", completed: false }
    ];
});

    const [newTask, setNewTask] = useState("");
    const [filter, setFilter] = useState("all");
    
    function addTask() {

        if (newTask.trim() === "") {
            return;
        }

        setTasks([
            ...tasks,
            {
                text: newTask,
                completed: false
            }
        ]);

        setNewTask("");
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function toggleComplete(index) {

        const updatedTasks = tasks.map((task, i) => {

            if (i === index) {
                return {
                    ...task,
                    completed: !task.completed
                };
            }

            return task;
        });

        setTasks(updatedTasks);
    }


    const filteredTasks = tasks.filter((task) => {

        if (filter === "active") {
            return !task.completed;
        }

        if (filter === "completed") {
            return task.completed;
        }

        return true;
    });


    useEffect(()=>{
        localStorage.setItem("tasks",JSON.stringify(tasks));
    },[tasks]);

    
    return (
        <div className="task-list">

            <h2>Task List</h2>

            <input
                type="text"
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="Write a task..."
            />
            <div className="task-actions">

    <button onClick={addTask}>
        Add Task
    </button>

    <button onClick={() => setFilter("all")}>
        All
    </button>

    <button onClick={() => setFilter("active")}>
        Active
    </button>

    <button onClick={() => setFilter("completed")}>
        Completed
    </button>

</div>

            {filteredTasks.length === 0 ? (
    <p>No tasks yet.</p>
) : (
    filteredTasks.map((task) => {
    const realIndex = tasks.indexOf(task);

    return (
        <Task
            key={realIndex}
            title={task.text}
            completed={task.completed}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            index={realIndex}
        />
    );
})
)}
        </div>
    );
}

export default TaskList;