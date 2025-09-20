import React, { useState } from 'react'
import {Route,Routes} from 'react-router-dom'
import Navbar from './component/Navbar/Navbar'
import Video from './Pages/video/Video'
import Home from './Pages/Home/Home'

const App = () => {

  const [sidebar,setsidebar] = useState(true);

  return (
    <div>
      <Navbar setsidebar={setsidebar}/>
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar}/>}/>
        <Route path='/video/:categoryId/:videoId' element={<Video/>}></Route>
      </Routes>
    </div>
  )
}

export default App