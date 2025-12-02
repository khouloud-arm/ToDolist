//import

import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from "../actionTypes/ToDoActionTypes"



// Reducer for ToDo application
// The reducer is a pure function that receives the current state and an action,
// and returns the new state without mutating the previous one.

import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from "../actionTypes/ToDoActionTypes"
import { SET_FILTER } from "../actionTypes/ToDoActionTypes"

// initialState defines the shape of the store slice managed by this reducer.
const initialState = {
    // tasksArray: list of task objects { id, description, isDone }
    tasksArray: [
        {
            id: Math.random(),
            description: "aller au cours de dance",
            isDone:false
        },
        {
            id: Math.random(),
            description: "Shopping",
            isDone:false
        },
    ],
    // filter controls which tasks are displayed: 'all' | 'done' | 'undone'
    filter: 'all',
}

// toDoReducer handles actions and returns a new state object.
const toDoReducer =(state = initialState,{type, payload}) => {
    switch (type) {
        // Add a new task to the end of tasksArray
        case ADD_TASK:
            return {...state, tasksArray:[...state.tasksArray, payload]};

        // Remove a task by filtering out the one with matching id
        case DELETE_TASK:
            return {...state, 
                tasksArray:state.tasksArray.filter((tsk) => tsk.id !== payload),
            };

        // Update the description of a specific task by id
        case EDIT_TASK:
            return{...state,
                tasksArray: state.tasksArray.map((tsk) =>
                    tsk.id === payload.id
                        ? {...tsk, description:payload.descriptionTodEdit}
                        : tsk
                )
            };

        // Toggle the isDone boolean for the specified task
        case DONE_TASK:
            return{...state,
                tasksArray: state.tasksArray.map((tsk) =>
                    tsk.id === payload
                        ? {...tsk,isDone: !tsk.isDone}
                        : tsk
                ),
            };

        // Update the filter used for displaying tasks
        case SET_FILTER:
            return {...state, filter: payload}

        // Default: return the current state unchanged
        default:
            return state ;    
    }
};

// Export the reducer as default for use when creating the store
export default toDoReducer;