import React from 'react'
import About_us from './About_us';
import Banner from './Banner';
import Contact_us from './Contact_us';
import Header from './Header';
import Left_menu from './Left_menu';
import Map from './Map';
import Previous_work from './Previous_work';

function Home() {
  return (
    <div>
      <div className="body">
      <Header />
      <div className="main_body">
      {/* eslint-disable-next-line */}
        <Left_menu/>
        <div className="body_content">
          <div className="section_list">
            <Banner/>
            {/* eslint-disable-next-line */}
            <Previous_work/>
            {/* eslint-disable-next-line */}
            <About_us/>
            <Map/>
            {/* eslint-disable-next-line */}
            <Contact_us/>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Home
