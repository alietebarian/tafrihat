import React from 'react'

export default function HomePage() {
  console.log(sessionStorage.getItem('user'));
  
  return (
    <div>HomePage</div>
  )
}
