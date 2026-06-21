import React from 'react'
import Navbaar from './components/Section1/navbar.jsx'
import Section1 from './components/Section1/Section1.jsx'
import Section2 from './components/Section2/Section2.jsx'
import { Users } from 'lucide-react'

const App = () => {

  const user=[
    {
      img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1668383207188-f5474588d674?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      intro:'',
      tag:'Under Served'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1779431739556-db15915dbc5a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Served'
    },

    {
      img:'https://plus.unsplash.com/premium_photo-1779431739556-db15915dbc5a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Served'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1779431739556-db15915dbc5a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Served'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1779431739556-db15915dbc5a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Served'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1779431739556-db15915dbc5a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Served'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1779431739556-db15915dbc5a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Served'
    },

    {
      img:'https://plus.unsplash.com/premium_photo-1779431739556-db15915dbc5a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Served'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1779431739556-db15915dbc5a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Served'
    },


  ]



  return (
    <div>

<Section1 users={user}/>
<Section2/>

    </div>
  )
}

export default App
