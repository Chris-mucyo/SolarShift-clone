import './App.css'
import AppLayout from './layouts/appLayout'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/home/home-page'

function App() {

  return (
    <>
       <Router>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
