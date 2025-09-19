import React from 'react'

export const Photo = ({imageUrl}) => {
  return (
    <div>
      <img className='img-fluid' src={imageUrl} alt="" />
    </div>
  )
}
