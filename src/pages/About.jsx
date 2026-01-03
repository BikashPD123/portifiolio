import React from 'react';
import Lap from "../images/lap.avif";

function About() {
    return (
        <div className='about-container'>
            <div className='About'>
                <img src={Lap} className='lap' alt="laptop" />
                <div className='about-content'>
                    <h2>ABOUT ME!</h2>
                    <p className='parag'>
                        Hi, I’m Bikash Prasad, a BCA student passionate about coding, animation, and creativity.
                        I love building projects, exploring new technologies, and dream of becoming a successful animator, director, and entrepreneur.
                    </p>
                    <p className='tagline'>“Code. Create. Innovate.”</p>
                </div>
            </div>
        </div>
    );
}

export default About;