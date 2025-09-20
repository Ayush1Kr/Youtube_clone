/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import './Playvideo.css'
// import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
// import user_profile from '../../assets/user_profile.jpg'
import { API_KEY, value_convertor } from '../../data'
import moment from 'moment'

const Playvideo = ({videoId}) => {

    const [apidata,setapidata]= useState(null);
    const [channeldata,setchanneldata] = useState(null);
    const [comment,setcomment] = useState([]);

    const fetchdata=async ()=>{
        const videodetail= `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
        
        await fetch(videodetail).then(res=>res.json()).then(data=>setapidata(data.items[0]))
        
    }

    const fetchchanneldata = async () => {
        // if (!apidata?.snippet?.channelId) return;

        // const channelId = apidata.snippet.channelId;

        // const response = await fetch(
        //     `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${channelId}&key=${API_KEY}`
        // );
        // const data = await response.json();

        // if (data.items && data.items.length > 0) {
        //     setchanneldata(data.items[0]);
        // }

        await fetch(`https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apidata.snippet.channelId}&key=${API_KEY}`).then(res=>res.json()).then(data=>setchanneldata(data.items[0]))

        await fetch(`https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${videoId}&key=${API_KEY}`).then(res=>res.json()).then(data=>setcomment(data.items))

    };


    useEffect(()=>{
        console.log(apidata);
        fetchdata();
    },[videoId])
    
    useEffect(()=>{
        console.log(channeldata)
        if(apidata) fetchchanneldata();
    },[apidata])

  return (
    <div className='play-video'>
        <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        <h3>{apidata?apidata.snippet.title:"Title Here"}</h3>
        <div className="play-video-info">
            <p>{apidata?value_convertor(apidata.statistics.viewCount):"16K"} &bull; {apidata?moment(apidata.snippet.publishedAt).fromNow():""}</p>
            <div>
                <span><img src={like} alt="" />{apidata?value_convertor(apidata.statistics.likeCount):155}</span>
                <span><img src={dislike} alt="" /></span>
                <span><img src={share} alt="" />Share</span>
                <span><img src={save} alt="" />Save</span>
                
            </div>
        </div>
        <div className="publisher">
            <img src={channeldata?channeldata.snippet.thumbnails.default.url:jack} alt="" />
            <div>
                <p>{apidata?apidata.snippet.channelTitle:""}</p>
                <span>{channeldata?value_convertor(channeldata.statistics.subscriberCount):"1M"} Subscribers</span>
            </div>
            <button>Subscribe</button>
        </div>
        <div className="vid-description">
            <p>{apidata?apidata.snippet.description.slice(0,250):"Description Here"}</p>
            <hr />
            <h4>{apidata?value_convertor(apidata.statistics.commentCount):133} Comments</h4>
            {
                comment && comment.map((item,index)=>{
                    return (

                        <div key={index} className='comment' >
                            <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
                            <div>
                                <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>1 day ago</span></h3>
                                <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                                <div className="comment-action">
                                    <img src={like} alt="" />
                                    <span>{value_convertor(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                    <img src={dislike} alt="" />

                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default Playvideo