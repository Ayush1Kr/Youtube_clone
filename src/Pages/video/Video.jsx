
import React from 'react'
import './Video.css'
import Playvideo from '../../component/Playvideo/Playvideo'
import Recommended from '../../component/Recommended/Recommended'
import { useParams } from 'react-router-dom'

const Video = () => {
  
  const { videoId, categoryId } = useParams(); // Correct casing

return (
  <div className='play-container'>
    <Playvideo videoId={videoId} /> {/* prop still lowercase */}
    <Recommended categoryId={categoryId}/>
  </div>
);

}

export default Video