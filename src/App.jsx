import { useState } from 'react'
import Header from './components/Header'
import HomePage from './components/HomePage'
import StubPage from './components/StubPage'
import './metrics'
import './App.css'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app">
      <Header page={page} onNavigate={setPage} />
      <main>
        {page === 'home' ? <HomePage /> : <StubPage page={page} />}
      </main>
    </div>
  )
}

export default App
