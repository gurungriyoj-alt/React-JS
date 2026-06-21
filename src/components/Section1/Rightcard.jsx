import React from 'react'
import Rightcardcontent from './Rightcardcontent'

const Rightcard = (props) => {
  return (
    <div className='h-full w-80 overflow-hidden relative rounded-[40px]   shrink-0'>
      <img className='h-full w-full object-cover' src={props.img} alt="Loading.. "/>
      <Rightcardcontent id={props.id} tag={props.tag}/>
    </div>
    
  )
}

export default Rightcard
