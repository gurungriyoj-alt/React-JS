import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {
  return (
    <div className='py-3 flex justify-between items-center h-[80vh] px-18 gap-10'>

      <Leftcontent/>
      
      <Rightcontent users={props.users}/>
    </div>
  )
}

export default Page1content
