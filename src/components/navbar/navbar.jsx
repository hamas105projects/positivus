import "./navbar.css"
function Navbar() {
  

  return (
   <nav>
    <div><img src="/images/logo.png" alt="main-logo" /></div>
    <div className="container-menu">
    
    <ul>
      <li className="nav-menu">About</li>
      <li className="nav-menu">Usecases</li>
      <li className="nav-menu">Pricing</li>
      <li className="nav-menu">Services</li>
      <li className="nav-menu">Blog</li>
    </ul>
    <div className="button-qoute">Request Quotes</div>
    </div>
    
   </nav>
  )
}

export default Navbar