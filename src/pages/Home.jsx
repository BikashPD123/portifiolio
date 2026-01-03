import React from 'react';
import Photo from "../images/photo.jpg"
import Github from "../images/github.jpg"
import Linkin from "../images/linkin.jpg"
import Youtube from "../images/yooutube.jpg"

function Home() {
    return (
        <>
            <div className='Home'>


                <p className='para1'>
                    <b> Hi!<br /></b>
                    I am Bikash<br />
                    Web designer
                </p>
                <img src={Photo} className='img' alt="my_image" />
                <button className='btn' >Contact</button>
                <div className="links">
                    <a href='https://www.youtube.com/watch?v=w8LcxY43N5Y&list=RDw8LcxY43N5Y&start_radio=1'>
                        <img src={Youtube} className='Youtube' alt="youtube" />
                    </a>
                    <a href='https://www.bing.com/search?q=linkedin'>
                        <img src={Linkin} className=' Youtube' alt="linkedin" />
                    </a>
                    <a href='https://www.bing.com/search?q=github'>
                        <img src={Github} className='Youtube' alt="github" />
                    </a>
                </div>


                <div className='design'></div>
                <div className='design2'></div>

            </div>
        </>
    );
}

export default Home;
