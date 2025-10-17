import React, { Component } from "react";
import TaskItem from "./TaskItem";
import "./TaskList.css";

export default class TaskList extends Component {
  render() {
    return (
      <div>
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {this.props.tasks.map((t, index) => (
              <TaskItem
                task={t}
                key={index}
                deleteTask={this.props.deleteTask}
                id={index}
                editTask={this.props.editTask}
                isCompleted={this.props.isCompleted}
                toggleTask={this.props.toggleTask}
              />
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
