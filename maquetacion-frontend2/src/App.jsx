import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Card from './components/Card'

function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="main-content">
        <Sidebar />
        <div className="cards-container">
          <Card />
          <Card />
        </div>
      </div>
    </div>
  )
}

export default App
