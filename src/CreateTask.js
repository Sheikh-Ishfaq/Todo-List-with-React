import React, { Component } from "react";
import "./CreateTask.css";

export default class CreateTask extends Component {
  constructor(props) {
    super(props);
    this.state = { taskName: "" };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }
  handleChange(e) {
    this.setState({ taskName: e.target.value });
  }
  handleSubmit(e) {
    e.preventDefault();
    this.props.addTask(this.state.taskName);
    this.setState({ taskName: "" });
  }
  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            value={this.state.taskName}
            onChange={this.handleChange}
          />
          <button className="add" type="submit">
            Add Task
          </button>
        </form>
      </div>
    );
  }
}
