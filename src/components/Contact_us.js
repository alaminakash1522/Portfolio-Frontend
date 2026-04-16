import React from 'react';
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
function Contact_us() {
    // useEffect(() => {
    //     // Register the ScrollTrigger plugin
    //     gsap.registerPlugin(ScrollTrigger);
    
    //     // Select elements from the DOM
    //     const panels = Array.from(document.querySelectorAll(".section"));
    //     console.log(panels);
    
    //     // Function to create the scroll trigger animations
    //     const createScroll01 = () => {
    //       panels.forEach((panel, index) => {
    //         const isLast = index === panels.length - 1;
    
    //         gsap
    //           .timeline({
    //             scrollTrigger: {
    //               trigger: panel,
    //               start: "top 100px",
    //               end: "bottom 20px",
    //               scrub: 1,
    //               pin: true,
    //               pinSpacing: false,
    //             },
    //           })
    //           // Animate Panel
    //           .to(
    //             panel,
    //             {
    //               ease: "none",
    //               startAt: { filter: "brightness(100%) blur(0px)" },
    //               filter: isLast
    //                 ? "none"
    //                 : "brightness(0%) blur(10px) drop-shadow(0 0 20px orange)",
    //               scale: 0.5,
    //               borderRadius: 40,
    //             },
    //             "<"
    //           );
    //       });
    //     };
    
    //     // Run the function to create scroll animations
    //     createScroll01();
    
    //     // Cleanup ScrollTrigger instances on component unmount
    //     // return () => {
    //     //   ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    //     // };
    //   }, []);
  return (
    <div className="section">
    <div className="contact-us">
      <header>
        <h1>Contact us</h1>
      </header>

      <div id="form">
        <div className="fish" id="fish"></div>
        <div className="fish" id="fish2"></div>

        <form id="waterform" method="post">
          <div className="formgroup" id="name-form">
            <label htmlFor="name">Your name*</label>
            <input type="text" id="name" name="name" />
          </div>

          <div className="formgroup" id="email-form">
            <label htmlFor="email">Your e-mail*</label>
            <input type="email" id="email" name="email" />
          </div>

          <div className="formgroup" id="message-form">
            <label htmlFor="message">Your message</label>
            <textarea id="message" name="message"></textarea>
          </div>

          <input type="submit" value="Send your message!" />
        </form>
      </div>
    </div>
  </div>
  )
}

export default Contact_us
