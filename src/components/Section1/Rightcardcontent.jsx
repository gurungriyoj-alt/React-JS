import React from 'react'

const Rightcardcontent = (props) => {
  return (
    <div className='h-full w-full absolute top-0 left-0 p-6 flex flex-col justify-between'>
          <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center text-xl font-bold' >{props.id+1}</h2>
          <div>
            <p className='text-lg leading-normal text-white '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta hic, reprehenderit consequuntur alias voluptates molestias.</p>
            <div className='flex justify-between'>
            <button className='bg-blue-500 text-white font-medium px-3 py-2 rounded-full my-1.5'>{props.tag}</button>
            <button className='bg-blue-500 text-white h-10 w-10 font-medium px-2 py-2 rounded-full my-1.5 '><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-right-icon lucide-move-right"><path d="M18 8L22 12L18 16"/><path d="M2 12H22" /></svg></button>
          </div>
          </div>
      </div>
  )
}

export default Rightcardcontent
