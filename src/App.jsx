import React, { useEffect, useState } from 'react';

import logo from '../public/images/logo.png'
// Cars:
import red_car from '../public/images/red_car.png'
import yellow_car from '../public/images/yellow_car.png'
import purple_car from '../public/images/purple_car.png'


// Bgs
import red_bg from '../public/images/Red_BG.png'
import yellow_bg from '../public/images/Yellow_BG.png'
import pink_bg from '../public/images/Pink_BG.png'


// Boys:

import red_boy from '../public/images/red_boy.png'
import yellow_boy from '../public/images/yellow_boy.png'
import pink_boy from '../public/images/pink_boy.png'




const App = () => {
  const [bg, setBg] = useState(red_bg);

  const [boy,setboy] = useState(red_boy)
  const [zoomedCar, setZoomedCar] = useState('red');

  const [isAnimating,setIsAnimating] = useState(true)

  const [current,setCurrent] = useState(red_boy)

  // const [heading11,setHeading11] = useState('ShadowStrike')
  // const [heading12,setHeading12] = useState('Bouncer')


  // const [h11Current,seth11current] = useState('ShadowStrike')
  // const [h12Current,seth12current] = useState('Bouncer')

  // const [hAnimate,setHAnimate] = useState(true)

  const [position,setPosition] = useState(1)

  const [para,setpara] = useState('Raised ring with shadowStriker  frosting and round bouncer')

  const toggleZoom = (car) => {
    setZoomedCar(prev => (prev === car ? null : car));

    if(car === 'red')
    {
      setBg(red_bg)
      setpara('Raised ring with shadowStriker  frosting and round bouncer')
      setPosition(1)

      // setHeading11('ShadowStrike')
      // setHeading12('Bouncer')

      // //Sliding Logics
      //   seth11current('ShadowStrike')
      //   seth12current('Bouncer')
      //   setHAnimate(false)

      //   setTimeout( () => {setHAnimate(true);setHeading11('ShadowStrike');setHeading12('Bouncer');seth11current('ShadowStrike');seth12current('Bouncer')},200)

      
      // Sliding Logics:
      setIsAnimating(false)
      setCurrent(red_boy)

      setTimeout( () => {setIsAnimating(true);setboy(red_boy)},300)
    }

    if(car === 'yellow')
      {
        setBg(yellow_bg)
        setpara('Raised ring Nightblade frosting and round Striker')
        setPosition(2)

        // //Sliding Logics
        // seth11current(h11Current)
        // seth12current(h12Current)
        // setHAnimate(false)

        // setTimeout( () => {setHAnimate(true);setHeading11('NightBlade');setHeading12('Striker');seth11current('NightBlade');seth12current('Striker')},200)

      
        // Sliding Logics
        setboy(current) 
        setIsAnimating(false)

        setTimeout( () => {setIsAnimating(true);setboy(yellow_boy);setCurrent(yellow_boy)},300)
      }

    if(car === 'purple')
      {
        setBg(pink_bg)
        setpara('Raised ring with Darknova frosting and round kicker')
        setPosition(3)

        // //Sliding Logics
        // seth11current(h11Current)
        // seth12current(h12Current)
        // setHAnimate(false)

        // setTimeout( () => {setHAnimate(true);setHeading11('DarkNova');setHeading12('Kicker');seth11current('DarkNova');seth12current('Kicker')},200)

        // Sliding logics 
        setboy(current)
        setIsAnimating(false)

        setTimeout( () => {setIsAnimating(true);setboy(pink_boy),setCurrent(pink_boy)},300)
      }
  }
 
  useEffect(() => {
    document.body.style.backgroundImage = `url(${bg})`;
    document.body.style.backgroundSize = 'cover';             // Fills screen while maintaining aspect ratio
    document.body.style.backgroundPosition = 'center';  
    document.body.style.backgroundAttachment = 'fixed'      // Centers image
    document.body.style.backgroundRepeat = 'no-repeat';       // No tiling
    document.body.style.backgroundAttachment = 'fixed';       // 📌 Fixes image while scrolling
    document.body.style.transition = 'background-image .4s';   // Smooth image change
                   // Full viewport width                      // Removes default spacing
    
    document.body.style.height = '80%';
    document.body.style.width = '100%';
    document.body.style.margin = '0px';

    document.documentElement.style.height = '100%';
    document.documentElement.style.width = '100%';
  }, [bg]);

  return (
    <div className='cont'>
      {/* <button
        onClick={() => setBg('/images/Red_BG.png')}
        style={{ color: 'black' }}
      >
        Change red
      </button>

      <button
        onClick={() => setBg('/images/Yellow_BG.png')}
        style={{ color: 'black' }}
      >
        Change yellow
      </button> */}

      <nav className='navigation'>
          <div className="logo_box">
              <img src={logo} alt="" />
          </div>

          <div className='the_gamer'>
            <p>The Gamer</p>
          </div>

          <div className="links">
            <ul>
              <li><a href="">Home</a></li>
              <li><a href="">Menu</a></li>
              <li><a href="">Our Story</a></li>
              <li><a href="">Reviews</a></li>
            </ul>
          </div>

          <div className="button_div">
            <button>Contact</button>
          </div>
      </nav>


      <section>
      <div className="left">
      <div className="l-one" >
        {/* <h1 key={heading11} className={`${hAnimate ? 'slide_down' : "slide_down_current"}`}>{heading11}</h1>
        <h1 key={heading12} className={`${hAnimate ? 'slide_down' : "slide_down_current"}`}>{heading12}</h1> */}

         <div className="inner_elements" 
         style={
            position === 1 ? {transform: "translateY(-0%)"} : 
            position === 2 ? {transform: "translateY(-33%)"} : 
            position === 3 ? {transform: "translateY(-67%)"} : {}
            }>
              <h1>ShadowStrike</h1>
              <h1>Bouncer</h1>

              <h1>NightBlade</h1>
              <h1>Striker</h1>

              <h1>DarkNova</h1>
              <h1>Kicker</h1>
         </div>
      </div>

      <div className="l-two">
        <p key={para} className="fade-in-out">{para}</p>
      </div>

      <div className="l-three">
        <div style={{
        position: 'relative',
        width: 'fit-content',
        height: 'fit-content',
      }}>
          <input
            type="image"
            src={red_car}
            alt="img.."
            onClick={() => toggleZoom('red')}
            style={{ position: 'absolute', top: 0, left: 0, transformOrigin: 'top left', width: zoomedCar === 'red' ? '111px' : '94px', height: zoomedCar === 'red' ? '133px' : '111px', border: zoomedCar === 'red' ? '7px solid #969292' : '0px solid transparent', transition: 'width 0.5s ease, height 0.5s ease, border 0.5s ease', boxSizing: 'border-box' }}
            />
        </div>
        <div style={{
        position: 'relative',
        width: 'fit-content',
        height: 'fit-content',
      }}>
          <input
            type="image"
            src={yellow_car}
            alt="img.."
            onClick={() => toggleZoom('yellow')}
            style={{ position: 'absolute', top: 0, left: 140, transformOrigin: 'top left', width: zoomedCar === 'yellow' ? '111px' : '94px', height: zoomedCar === 'yellow' ? '133px' : '111px', border: zoomedCar === 'yellow' ? '7px solid #969292' : '0px solid transparent', transition: 'width 0.5s ease, height 0.5s ease, border 0.5s ease', boxSizing: 'border-box' }}

          />
        </div>
        <div style={{
        position: 'relative',
        width: '10px',
        height: 'fit-content',
      }}>
          <input
            type="image"
            src={purple_car}
            alt="img.."
            onClick={() => toggleZoom('purple')}
            style={{ position: 'absolute', top: 0, left: 280, transformOrigin: 'top left', width: zoomedCar === 'purple' ? '111px' : '94px', height: zoomedCar === 'purple' ? '133px' : '111px', border: zoomedCar === 'purple' ? '7px solid #969292' : '0px solid transparent', transition: 'width 0.5s ease, height 0.5s ease, border 0.5s ease', boxSizing: 'border-box' }}
          />
        </div>
      </div>

      <div className="l-four">
        <button>Play Now</button>
        <button>View Menu</button>
      </div>
    </div>

            <div className="right">
                   <div className="r_holder"
                   style={
                    position === 1 ? {boxShadow: '0px 0px 70px 60px #F27A7A, inset 0px 0px 70px 60px #F27A7A',transition: "all 1s ease-out",opacity:'1'} : 
                    position === 2 ? {boxShadow: '0px 0px 70px 60px #DBE37F, inset 0px 0px 70px 60px #DBE37F',transition: "all 1s ease-out",opacity:'1'} :
                    position === 3 ? {boxShadow: '0px 0px 70px 60px #ED50BB, inset 0px 0px 70px 60px #ED50BB',transition: "all 1s ease-out",opacity:'1'} : {}
                   }>
                      
                   </div>

                   <div className="r-one"
                   style={
                    position === 1 ? {boxShadow: '0 30px 14px -10px #F27A7A',transition: "all 1s ease-out",opacity:'1'} : 
                    position === 2 ? {boxShadow: '0 30px 14px -10px #DBE37F',transition: "all 1s ease-out",opacity:'1'} :
                    position === 3 ? {boxShadow: '0 30px 14px -10px #ED50BB',transition: "all 1s ease-out",opacity:'1'} : {}
                   }>
                        <img 
                        style={boy === red_boy   ? {border:'4px solid #F87575',transition: 'border 0.5s ease'}:   
                                boy === yellow_boy ? {border:'4px solid #DBE37F',transition: 'border 0.5s ease'} :
                                boy === pink_boy ? {border:'4px solid #ED50BB',transition: 'border 0.5s ease'} : {}} 
                                className={`r_images ${isAnimating ? 'slide_in' : 'slide_out'}`}
                        src={boy}
                        key={boy} 
                        alt="" 
                        />
                      </div>
            </div>
      </section>  
      

    </div>
  );
};

export default App;
