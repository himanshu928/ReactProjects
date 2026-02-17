import React from 'react'
import '../styles/navbar.css';
import nike from '../assets/brand_logo.png';

function Navbar() {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">
        <img src={nike} alt="Logo" />
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <a href="/" className="nav-link">MENU</a>
          </li>
          <li className="nav-item">
            <a href="/about" className="nav-link">LOCATION</a>
          </li>
          <li className="nav-item">
            <a href="/about" className="nav-link">ABOUT</a>
          </li>
          <li className="nav-item">
            <a href="/about" className="nav-link">CONTACT</a>
          </li>
        </ul>
        <div className='login-btn-container'>
            <button className='login-button'>Login</button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
