function TaskCard(props) {
  return (
    <div style={{border: "1px solid brown", padding: "10px", margin: "10px"}}>
      <h3>{props.title}</h3>
      <p>Due Date: {props.dueDate}</p>
    </div>
  );
}

export default TaskCard;