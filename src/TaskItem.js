import React, { Component } from "react";
import "./TaskItem.css";

export default class TaskItem extends Component {
  constructor(props) {
    super(props);
    this.state = { taskName: this.props.task.taskName, isEditing: false };
    this.handleDelete = this.handleDelete.bind(this);
    this.handleEdit = this.handleEdit.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.handleBack = this.handleBack.bind(this);
    this.toggleTask = this.toggleTask.bind(this);
  }
  handleDelete(index, e) {
    this.props.deleteTask(index);
  }
  handleEdit(e) {
    this.setState({ isEditing: true });
  }
  handleChange(e) {
    this.setState({ taskName: e.target.value });
  }
  handleSubmit(e) {
    this.props.editTask(this.props.id, this.state.taskName);
    this.setState({ isEditing: false });
  }
  handleBack(e) {
    this.setState({ taskName: this.props.task.taskName, isEditing: false });
  }
  toggleTask(e) {
    this.props.toggleTask(this.props.id);
  }

  render() {
    let result = (
      <tr>
        <td>
          <input
            onClick={this.toggleTask}
            id={this.props.id}
            type="checkbox"
            readOnly
          />
          <label
            style={{ cursor: "pointer" }}
            htmlFor={this.props.id}
            className={
              this.props.task.isCompleted ? "completed" : "not-Completed"
            }
          >
            {this.props.task.taskName}
          </label>{" "}
        </td>
        <td className="Action">
          <button className="edit task" onClick={this.handleEdit}>
            Edit
          </button>
          <button
            className="delete task"
            onClick={() => {
              this.handleDelete(this.props.id);
            }}
          >
            Delete
          </button>
        </td>
      </tr>
    );
    return this.state.isEditing === true ? (
      <tr>
        <td>
          <input
            type="text"
            value={this.state.taskName}
            onChange={this.handleChange}
          />
        </td>
        <td>
          <button
            className="save task"
            type="submit"
            onClick={this.handleSubmit}
          >
            Save
          </button>
          <button className="back task" onClick={this.handleBack}>
            Back
          </button>
        </td>
      </tr>
    ) : (
      result
    );
  }
}
