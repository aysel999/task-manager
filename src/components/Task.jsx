import "./Task.css";

function Task({title, completed, toggleComplete, deleteTask, index}) {
    return(
        <div className="task">

            <input 
                type="checkbox"
                checked={completed}
                onChange={() => toggleComplete(index)}
            />

            <span className={completed ? "completed" : ""}>
                {title}
            </span>

            <button onClick={() => deleteTask(index)}>
                Delete
            </button>

        </div>
    );
}

export default Task;