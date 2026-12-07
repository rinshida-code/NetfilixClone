import React from 'react'
import './Navbar.css'

import logo from '../../../assets/logo.png'
import searchIcon from '../../../assets/search_icon.svg'
import bellIcon from '../../../assets/bell_icon.svg'
import profileIcon from '../../../assets/profile_img.png'
import caretIcon from '../../../assets/caret_icon.svg'
function Navbar() {
  return (
    <div className='navbar'>

      <div className='navbar-left'>
        <img src={logo} alt="Netflix Logo" />

        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Language</li>
        </ul>
      </div>

      <div className='navbar-right'>
        <img src={searchIcon} alt="Search" className='icons' />
        <p>Children</p>
        <img src={bellIcon} alt="Notifications" className='icons' />

        <div className='navbar-profile'>
          <img src={profileIcon} alt="Profile" className='icons' />
          <img src={caretIcon} alt="Caret" className='icons' />
        </div>
      </div>

    </div>
  )
}

export default Navbar
