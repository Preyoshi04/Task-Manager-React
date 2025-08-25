import TodoItem from "./TodoItem";

const TodoList = (props) => {
  let myStyle = {
    minHeight: "70vh",
    margin: "40px auto",
  };
  return (
    <>
      <div className="container" style={myStyle}>
        <h2 className="my-2 text-decoration-underline"><strong>My Task List</strong></h2>
        {props.tasks.length === 0
          ? "No Tasks to show"
          : props.tasks.map((task) => {
              return (
                <TodoItem
                  task={task}
                  deleteTask={props.deleteTask}
                />
              );
            })}
            </div>
    </>
  );
};

export default TodoList;
