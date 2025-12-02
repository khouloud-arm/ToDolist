
import './App.css'
import AddTask from './components/addTask/AddTask'
import ListTasks from './components/listTasks/ListTasks'
import bg from './assets/background.jpg'

// Root app component. We import the background image and apply it inline
// to ensure the bundler includes the image and the path resolution works.
function App() {
  const bgStyle = {
    backgroundImage: `linear-gradient(rgba(5,10,20,0.45), rgba(5,10,20,0.45)), url(${bg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    minHeight: '100vh',
    padding: '2rem 0'
  }

  // The returned JSX renders the header, add form and the task list.
  // Inline styles for the .app-bg wrapper ensure the imported image is used.
  return (
    <div className="app-bg" style={bgStyle}>
      <div className="app-container">
        <header>
          <h1 className="app-title">ToDolist <span className="title-dot" aria-hidden="true"/></h1>
          <p className="app-subtitle">Organisez vos tâches simplement et rapidement</p>
        </header>
        <AddTask/>
        <ListTasks/>
      </div>
    </div>
  )
}

export default App
