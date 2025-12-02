import React from 'react'
import "./task.css"
import {Accordion, Button} from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { deleteTask, doneTask } from '../../JS/actions/toDoactions';
import EditTask from '../editTask/EditTask';

/**
 * Task component
 * - Displays a single task inside an accordion card
 * - Provides Edit, Delete and Done/Undone actions
 */
const Task = ({task}) => {
  const dispatch = useDispatch()

  // Helper: remove a task when Delete is clicked
  const handleDelete = () => dispatch(deleteTask(task.id))

  // Helper: toggle done state
  const handleToggleDone = () => dispatch(doneTask(task.id))

  return (
    <div className="task-card">
      <Accordion defaultActiveKey="0">
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            {/* Strike-through the description when task is done */}
            <h4 style={{ textDecoration: task.isDone ? "line-through" : null }}>
              {task.description}
            </h4>
          </Accordion.Header>
          <Accordion.Body>
            <div>
              {/* EditTask opens a modal to edit the description */}
              <EditTask task={task}/>

              {/* Delete button removes the task from the store */}
              <Button variant="outline-danger" className='m-2' onClick={handleDelete}>Delete</Button>

              {/* Toggle done/undone */}
              <Button variant="outline-success" onClick={handleToggleDone}>
                {task.isDone ? "UnDone" : "Done"}
              </Button>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}

export default Task