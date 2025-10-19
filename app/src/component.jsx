import React from 'react'
import './style.css';
import image from './assets/suriya.png'
import video from './assets/suriyavdo.MP4'
import vdo from './assets/survdo.MP4';
function Component() {
  return (
    <div>
      <h1>suriya</h1>
      <img src={image} alt="" width="100px" height="100px"/>
      <div className='suriya'>
        <video src={video} alt="" width="500px" height="500px"controls></video>
        <video src={vdo} width="500px" height="500px"controls></video>
      </div>
      
    </div>
  )
}

export default Component
