import Link from 'next/link'
import React from 'react'

function Header() {
  return (
    <ul className="container flex justify-between mx-auto">
        <Link href="/contact">Contact</Link>
        <Link href="/service">Service</Link>
    </ul>
  )
}

export default Header