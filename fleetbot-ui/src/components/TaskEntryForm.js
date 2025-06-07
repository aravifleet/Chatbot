import React, { useState } from "react";

function TaskEntryForm({ onTaskSubmit }) {
  const [taskName, setTaskName] = useState("");
  const [hoursWorked, setHoursWorked] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Send task details to parent component
    onTaskSubmit(taskName, hoursWorked);
    setTaskName("");
    setHoursWorked("");
  };

  return (
    <div>
      <h3>Enter Task</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Hours Worked"
          value={hoursWorked}
          onChange={(e) => setHoursWorked(e.target.value)}
        />
        <button type="submit">Submit Task</button>
      </form>
    </div>
  );
}

export default TaskEntryForm;
