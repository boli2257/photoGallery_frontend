import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

export const Header = ({currentIndex, total}) => {

  return (
    <div>
        <h1>Fotogaléria</h1>
        <h4 style={{color:"gray"}}>{currentIndex} / {total}</h4>
        <h6 style={{color:"gray"}}>Lapozz a képek között!</h6>
    </div>
  )
}