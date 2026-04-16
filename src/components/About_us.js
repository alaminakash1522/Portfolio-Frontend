import React from 'react'

function About_us() {
    return (
    <>
        <div className="section">
            <div className="About_us_area">
                <div className="aboutus_head">
                    <h1>About Us</h1>
                </div>
                <div className="about_us_top">
                    <div className="about_us_top_left">
                        <h1>We <br />believe in <br />passionate <br />people.</h1>
                    </div>
                    <div className="about_us_top_right">
                        <img
                            src="images/1_I1NY8yKrymEsPxleRoM7hQ.gif"
                            alt="MyImage"
                        />
                    </div>
                </div>
                <div className="about_us_bottom">
                    <div className="about_us_single">
                        <img src="images/about-philosophy.jpg" alt="" className="aboutImage one" />
                        <p>History</p>
                        <div className="about_modal mOne">
                            <h4>Hello There</h4>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat odit quos expedita provident veritatis. Vel ex vero ratione.</p>
                        </div>
                    </div>
                    <div className="about_us_single">
                        <img src="images/about-philosophy.jpg" alt="" className="aboutImage two" />
                        <p>Philosophy</p>
                        <div className="about_modal mTwo">
                            <h4>Hello There</h4>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat odit quos expedita provident veritatis. Vel ex vero ratione.</p>
                        </div>
                    </div>
                    <div className="about_us_single">
                        <img src="images/about-philosophy.jpg" alt="" className="aboutImage three" />
                        <p>Winners</p>
                        <div className="about_modal mThree">
                            <h4>Hello There</h4>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat odit quos expedita provident veritatis. Vel ex vero ratione.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
    )
}

export default About_us
