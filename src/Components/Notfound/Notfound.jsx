import React from 'react'
import imgNotfound from '../../error-page-not-found.webp'
export default function Notfound() {
  return (
    <div className=''>
      <img src={imgNotfound} className='w-100 h-75' alt="page Notfound" />
    </div>
  )
}
