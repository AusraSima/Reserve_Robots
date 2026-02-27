import './App.css'
import Header from './components/Header'
import RobotsList from './components/RobotsList'
import { robots } from './robots'

function App() {


  return (
    <>
      <Header />
      <RobotsList robots={robots}/>

    </>
  )
}

export default App
