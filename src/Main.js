import React, { Component } from "react";
import CreateTask from "./CreateTask";
import TaskList from "./TaskList";
import "./Main.css";

export default class Main extends Component {
  constructor(props) {
    super(props);
    this.state = { tasks: [] };
    this.addTask = this.addTask.bind(this);
    this.deleteTask = this.deleteTask.bind(this);
    this.editTask = this.editTask.bind(this);
    this.toggleTask = this.toggleTask.bind(this);
  }
  deleteTask(i, e) {
    let arr = this.state.tasks.filter((task, index) => {
      return i !== index;
    });
    this.setState({ tasks: arr });
  }
  addTask(task) {
    if (task.trim() !== "") {
      let newObj = { taskName: task, isCompleted: false };
      let arr = [...this.state.tasks, newObj];
      this.setState({ tasks: arr });
    } else {
      alert("Task cannot be blank!!");
    }
    return;
  }
  editTask(index, newTask) {
    let arr = [...this.state.tasks];
    arr[index].taskName = newTask;
    this.setState({ tasks: arr });
  }
  toggleTask(index) {
    let arr = [...this.state.tasks];
    arr[index].isCompleted = !arr[index].isCompleted;
    this.setState({ tasks: arr });
    return;
  }
  render() {
    return (
      <div className="Main">
        <h1>Todo List</h1>
        <div className="content">
          <CreateTask addTask={this.addTask} />
          <TaskList
            tasks={this.state.tasks}
            deleteTask={this.deleteTask}
            editTask={this.editTask}
            isCompleted={this.state.isCompleted}
            toggleTask={this.toggleTask}
          />
        </div>
      </div>
    );
  }
}
