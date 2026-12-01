import React from 'react'
import "./navbar.css"
import Link from 'next/link'

const Navbar = () => {
  return (
    
    <nav className='navbar' id='navbar'>
        <Link href={"/"}>
            Dbug
        </Link>
    </nav>
  )
}

export default Navbar