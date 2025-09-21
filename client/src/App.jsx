import './App.css'
import NavBar from './components/NavBar'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
function App() {

  return (
    <>

   <header>
    <NavBar/>
   </header>

     <Router>
      {/* <nav style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
        <Link to="/login" style={{ marginRight: '10px' }}>Login</Link>
        <Link to="/register">Register</Link>
      </nav> */}

      <Routes>
          <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
      
      </Routes>
    </Router>
    
    </>
  )
}

export default App
