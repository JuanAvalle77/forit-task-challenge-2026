import { Route, Routes } from 'react-router-dom'
import './App.css'
import TaskList from './components/TaskList.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<TaskList />} />
    </Routes>
  )
}

export default App
