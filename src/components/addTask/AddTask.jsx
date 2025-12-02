import React, { useState } from 'react'
import "./addTask.css"
import {Form, Button} from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addTask } from '../../JS/actions/toDoactions';

/**
 * AddTask component
 * - Provides a simple form to create and dispatch a new task
 */
const AddTask = () => {
  // Local state for the controlled input field
  const [newDescription,setNewDescription]=useState("")
  const dispatch = useDispatch()

  // Handler called when the form is submitted
  const handleAddTask=(e)=>{
    e.preventDefault()

    // Build the task object expected by the reducer
    const newTask ={
      id:Math.random(),
      description:newDescription.trim(),
      isDone:false,
    }

    // Dispatch action to add the task to Redux store
    dispatch(addTask(newTask))

    // clear input after adding
    setNewDescription("")
  }

  return (
    <div className="add-task">
      {/* Form.Control is a controlled input bound to newDescription */}
      <Form onSubmit={handleAddTask} className="add-task-form">
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Control type="text" 
            placeholder="entrer votre description"
            value={newDescription}
            onChange={(e) =>setNewDescription(e.target.value)}
            required /> 
        </Form.Group>

        {/* Submit button triggers handleAddTask */}
        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </div>
  )
}

export default AddTask