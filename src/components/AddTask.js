import { useState } from "react";

const AddTask = (props) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [time,setTime] = useState("");
  const [date,setDate] = useState("");

  const handleTitle = (e) => {
    setTitle(e.target.value);
  };

  const handleDesc = (e) => {
    setDesc(e.target.value);
  };

  const handleTime = (e) => {
    setTime(e.target.value);
  };

  const handleDate = (e) => {
    setDate(e.target.value);
  };

  const submitTask = (e) => {
    e.preventDefault(); // ✅ prevents page reload
    if (!title || !desc) {
      window.alert("You must fill all the feilds below!!");
      return;
    }
    else{
        props.addTask(title, desc,time,date);
        setTitle(""); // clear inputs
        setDesc("");
        setTime("");
        setDate("");
    }
    
  };
return (
  <div className="container my-5 shadow p-3 mb-5 rounded" style={{ backgroundColor: "#D4F6FF" }}>
    <h2 className="fw-bold">Add A Task</h2>
    <form onSubmit={submitTask} className="row">
      
      <div className="col-md-6">
        {/* Task title */}
        <div className="mb-3 fs-4">
          <label htmlFor="taskTitle" className="form-label">Task Title</label>
          <input
            type="text"
            className="form-control"
            id="taskTitle"
            value={title}
            onChange={handleTitle}
          />
        </div>

        {/* Task description */}
        <div className="mb-3 fs-4">
          <label htmlFor="taskDescription" className="form-label">Task Description</label>
          <input
            type="text"
            className="form-control"
            id="taskDescription"
            value={desc}
            onChange={handleDesc}
          />
        </div>
      </div>

      <div className="col-md-6">
        <div className="mb-3 fs-4">
          <label htmlFor="taskDate" className="form-label">Task Date</label>
          <input
            type="date"
            className="form-control"
            id="taskDate"
            value={date}
            onChange={handleDate}
          />
        </div>

        <div className="mb-3 fs-4">
          <label htmlFor="taskTime" className="form-label">Task Time</label>
          <input
            type="time"
            className="form-control"
            id="taskTime"
            value={time}
            onChange={handleTime}
          />
        </div>
      </div>

      {/* Submit button full width */}
      <div className="col-12 text-center">
        <button type="submit" className="btn btn-sm btn-outline-success">
          Add Task
        </button>
      </div>
    </form>
  </div>
);
};

export default AddTask;
