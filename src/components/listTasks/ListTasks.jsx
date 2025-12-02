import React from 'react'
import "./listTasks.css"
import Task from '../task/Task'
import { useSelector, useDispatch } from 'react-redux'
import { setFilter } from '../../JS/actions/toDoactions'

/**
 * ListTasks component
 * - Reads tasks from Redux store and applies a filter
 * - Dispatches `setFilter` to change which tasks are shown
 */
const ListTasks = () => {
  // Read tasks and current filter from the store
  const tasks = useSelector((state) => state.toDoReducer.tasksArray)
  const filter = useSelector((state) => state.toDoReducer.filter)
  const dispatch = useDispatch()

  // Compute filtered list based on the selected filter
  const filteredTasks = tasks.filter((t) => {
    if (filter === 'all') return true
    if (filter === 'done') return t.isDone === true
    if (filter === 'undone') return t.isDone === false
    return true
  })

  return (
    <div className="list-tasks">
      {/* Filter controls dispatch actions to change global filter */}
      <div className="filter-controls" style={{marginBottom: '10px'}}>
        <button onClick={() => dispatch(setFilter('all'))} className={filter==='all'? 'active' : ''}>All</button>
        <button onClick={() => dispatch(setFilter('done'))} className={filter==='done'? 'active' : ''}>Done</button>
        <button onClick={() => dispatch(setFilter('undone'))} className={filter==='undone'? 'active' : ''}>Not Done</button>
      </div>

      {/* Render each task as a Task component */}
      {filteredTasks.map((task) => (<Task key={task.id} task={task}/>))}

    </div>
  )
}

export default ListTasks