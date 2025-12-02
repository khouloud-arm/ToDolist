import { ADD_TASK, DELETE_TASK, EDIT_TASK, DONE_TASK, SET_FILTER } from "../actionTypes/ToDoActionTypes"

// Action creators: functions that return action objects.
// These are dispatched from components to update the Redux store.

/**
 * Add a new task to the list.
 * @param {Object} newTask - Task object { id, description, isDone }
 */
export const addTask =(newTask) => {
    return {
          type:ADD_TASK,
          payload:newTask
    }
}

/**
 * Delete a task by id.
 * @param {number|string} id - id of the task to remove
 */
export const deleteTask =(id) => {
    return {
          type:DELETE_TASK,
          payload:id
    }
}

/**
 * Edit a task description.
 * @param {number|string} id - id of the task to edit
 * @param {string} descriptionTodEdit - new description text
 */
export const editTask =(id, descriptionTodEdit) => {
    // returns an action with payload containing id and new description
    return {
          type:EDIT_TASK,
          payload:{id, descriptionTodEdit}
    }
}

/**
 * Toggle the done state of a task.
 * @param {number|string} id - id of the task to toggle
 */
export const doneTask =(id) => {
    return {
          type:DONE_TASK,
          payload:id,
    }
}

/**
 * Set the current filter for the task list.
 * payload should be one of: 'all', 'done', 'undone'
 */
export const setFilter = (filter) => {
    return {
        type: SET_FILTER,
        payload: filter,
    }
}

