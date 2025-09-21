import "../App.css";


const NavBar = () => {
  return (
    <>
    <div className="one">
        <div className="heading">
          {/* <h1>Welcome To My Page!</h1> */}
        </div>
            <nav className="navbar">
                <ul className="nav-links">
                    {/* <li><a href="/">Home</a></li> */}
                    <li><a href="/login">Login</a></li>
                    <li><a href="/">Register</a></li>
                  
                </ul>
            </nav>
        
    </div>
    </>
  )
}
export default NavBar