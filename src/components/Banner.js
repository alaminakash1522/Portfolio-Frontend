import React from 'react'

function Banner() {
  return (
    <div className="section">
      <div className="banner">
        <div className="banner_top">
          <div className="banner_top_left">
            <h2>Your next<br />interactive <br />workplace</h2>
            <a href="/"
              >Hire Us <i className="fa-solid fa-arrow-right"></i
            ></a>
          </div>
          <div className="banner_top_right">
            <div id="avatar-container">
              <div id="avatar-loading"></div>
            </div>
          </div>
        </div>
        <div className="border"></div>
        <div className="banner_bottom">
          <div className="team_members">
            <div className="member">
              <img
                src="https://avatar.iran.liara.run/public/boy?username=Ash"
                alt=""
              />
              <div className="texty">
                <h3>Akash</h3>
                <br />
                <p>A Cool guy with various experiences.</p>
              </div>
            </div>
            <div className="member">
              <img
                src="https://avatar.iran.liara.run/public/boy?username=Ash"
                alt=""
              />
              <div className="texty">
                <h3>Akash</h3>
                <br />
                <p>A Cool guy with various experiences.</p>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  )
}

export default Banner
