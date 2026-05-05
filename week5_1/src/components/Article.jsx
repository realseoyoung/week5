import React, {useState } from 'react'
import full_heart from '../asset/img/full_heart.png'
import comment from '../asset/img/comment.png'  
import empty_heart from '../asset/img/empty_heart.png'

const Article = ({ title, content }) => { 
    const [liked,changelike] = useState(true)

    const heartclick = () =>{
        changelike(!liked)
    }
  return (
    <div>
        <div id="Article_wrap">
            <div className='article'>
                <h1>{title}</h1>
                <p>
                    {content}
                </p>
            </div>
            <div className="icon_group">
                <div className="comment">
                    <img src={comment} alt="" />    
                    0
                </div>
                <div className="heart" onClick={heartclick}>
                <img src={liked ? full_heart : empty_heart} alt="" />
                {liked ? 1 : 0}
            </div>
            </div>
            
            <footer>
                <input type="text"
                placeholder='댓글을 입력해주세요!'/>
                <button>등록 </button>
            </footer>
        </div>
    </div>
  )
}

export default Article;