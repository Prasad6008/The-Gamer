import React, { useEffect, useState } from 'react';

import logo from '../public/images/logo.png'
// Cars
import red_car from '../public/images/red_car.png'
import yellow_car from '../public/images/yellow_car.png'
import purple_car from '../public/images/purple_car.png'
// Backgrounds
import red_bg from '../public/images/Red_BG.png'
import yellow_bg from '../public/images/Yellow_BG.png'
import pink_bg from '../public/images/Pink_BG.png'
// Boys
import red_boy from '../public/images/red_boy.png'
import yellow_boy from '../public/images/yellow_boy.png'
import pink_boy from '../public/images/pink_boy.png'

const THEMES = [
  { id: 'red', car: red_car, bg: red_bg, boy: red_boy, glow: '#F27A7A', border: '#F87575', shift: '0%',
    para: 'Raised ring with shadowStriker  frosting and round bouncer' },
  { id: 'yellow', car: yellow_car, bg: yellow_bg, boy: yellow_boy, glow: '#DBE37F', border: '#DBE37F', shift: '-33%',
    para: 'Raised ring Nightblade frosting and round Striker' },
  { id: 'purple', car: purple_car, bg: pink_bg, boy: pink_boy, glow: '#ED50BB', border: '#ED50BB', shift: '-67%',
    para: 'Raised ring with Darknova frosting and round kicker' },
];

const CSS = `
/* background layers crossfade smoothly */
.bg_layer{ position:fixed; inset:0; z-index:-1; background:center / cover no-repeat; opacity:0; transform:scale(1.06);
  transition:opacity 1.1s ease, transform 1.8s cubic-bezier(.22,1,.36,1); will-change:opacity,transform; }
.bg_layer.show{ opacity:1; transform:scale(1); }

/* soft glow, no hard block */
.r_holder{ transition:box-shadow 1.1s ease !important; pointer-events:none; }
.r-one{ transition:box-shadow 1.1s ease !important; }

/* remove the black square behind the logo */
.logo_box img{ mix-blend-mode:screen; }

.r_images{ animation:boyIn .8s cubic-bezier(.22,1,.36,1) both !important; }
@keyframes boyIn{ from{ opacity:0; translate:0 40px; scale:.96; filter:blur(8px); } }
.inner_elements{ transition:transform .8s cubic-bezier(.22,1,.36,1) !important; }

.l-three input{ cursor:pointer; }
.l-three input:hover{ filter:brightness(1.2); }

/* tablet and mobile only: desktop stays as designed */
@media (max-width:1100px){
  html, body{ height:auto !important; overflow-x:hidden; }
  .cont{ width:100% !important; height:auto !important; min-height:100svh; margin:0 !important; padding:16px !important; box-sizing:border-box; }
  .cont *{ box-sizing:border-box; }

  .navigation{ display:flex !important; flex-wrap:wrap !important; align-items:center !important; justify-content:center !important;
    gap:12px 20px !important; width:100% !important; height:auto !important; margin:0 !important; padding:0 !important; position:static !important; }
  .navigation > *{ position:static !important; margin:0 !important; width:auto !important; height:auto !important; }
  .logo_box img{ width:64px !important; height:64px !important; object-fit:contain; }
  .links ul{ display:flex !important; flex-wrap:wrap; justify-content:center; gap:8px 24px !important; margin:0 !important; padding:0 !important; }
  .links li{ margin:0 !important; padding:0 !important; }

  .cont section{ display:flex !important; flex-direction:column !important; align-items:center !important; gap:40px;
    width:100% !important; height:auto !important; margin:24px 0 0 !important; padding:0 !important; }
  .left, .right{ position:relative !important; inset:auto !important; width:100% !important; max-width:560px; height:auto !important; margin:0 !important; padding:0 !important; }
  .left{ display:flex !important; flex-direction:column; align-items:center; gap:20px; text-align:center; }
  .l-one, .l-two, .l-three, .l-four{ position:static !important; margin:0 !important; padding:0 !important; width:100% !important; }

  .l-one{ font-size:clamp(40px,11vw,72px); height:2.6em !important; overflow:hidden; }
  .l-one h1{ margin:0 !important; font-size:1em !important; line-height:1.3 !important; height:1.3em; }
  .l-two{ height:auto !important; }
  .l-two p{ margin:0 !important; font-size:clamp(16px,4vw,22px) !important; }

  .l-three{ display:flex !important; justify-content:center; align-items:center; gap:clamp(10px,4vw,28px); height:140px !important; }
  .l-three > div{ width:auto !important; }
  .l-three input{ position:static !important; display:block; max-width:26vw; }
  .l-four{ display:flex !important; justify-content:center; flex-wrap:wrap; gap:14px; height:auto !important; }
  .l-four button{ margin:0 !important; }

  .right{ display:flex !important; justify-content:center; padding:0 0 48px !important; }
  .r_holder{ position:absolute !important; inset:12% 22% !important; width:auto !important; height:auto !important; }
  .r-one{ position:relative !important; inset:auto !important; width:min(78vw,380px) !important; height:auto !important; margin:0 !important; }
  .r_images{ display:block; width:100% !important; height:auto !important; }
}
@media (prefers-reduced-motion:reduce){
  .bg_layer, .inner_elements{ transition:none !important; }
  .r_images{ animation:none !important; }
}
`;

const App = () => {
  const [active, setActive] = useState('red');
  const theme = THEMES.find((t) => t.id === active);

  // the backgrounds are now drawn by the layers below, not by <body>
  useEffect(() => {
    document.body.style.background = '#0b0b0b';
    document.body.style.margin = '0px';
  }, []);

  const { glow } = theme;

  return (
    <div className='cont'>
      <style>{CSS}</style>

      {THEMES.map((t) => (
        <div
          key={t.id}
          aria-hidden="true"
          className={`bg_layer ${t.id === active ? 'show' : ''}`}
          style={{ backgroundImage: `url(${t.bg})` }}
        />
      ))}

      <nav className='navigation'>
        <div className="logo_box">
          <img src={logo} alt="The Gamer logo" />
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
          <div className="l-one">
            <div className="inner_elements" style={{ transform: `translateY(${theme.shift})` }}>
              <h1>ShadowStrike</h1>
              <h1>Bouncer</h1>
              <h1>NightBlade</h1>
              <h1>Striker</h1>
              <h1>DarkNova</h1>
              <h1>Kicker</h1>
            </div>
          </div>

          <div className="l-two">
            <p key={theme.para} className="fade-in-out">{theme.para}</p>
          </div>

          <div className="l-three">
            {THEMES.map((t, i) => {
              const selected = t.id === active;
              return (
                <div key={t.id} style={{ position: 'relative', width: i === 2 ? '10px' : 'fit-content', height: 'fit-content' }}>
                  <input
                    type="image"
                    src={t.car}
                    alt={`${t.id} car theme`}
                    onClick={() => setActive(t.id)}
                    style={{
                      position: 'absolute', top: 0, left: i * 140, transformOrigin: 'top left',
                      width: selected ? '111px' : '94px', height: selected ? '133px' : '111px',
                      border: selected ? '7px solid #969292' : '0px solid transparent',
                      transition: 'width .5s ease, height .5s ease, border .5s ease, filter .3s',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div className="l-four">
            <button>Play Now</button>
            <button>View Menu</button>
          </div>
        </div>

        <div className="right">
          <div
            className="r_holder"
            style={{ boxShadow: `0 0 90px 45px ${glow}55, 0 0 180px 90px ${glow}26`, opacity: 1 }}
          />

          <div className="r-one" style={{ boxShadow: `0 0 35px ${glow}66, 0 34px 60px -18px ${glow}88`, opacity: 1 }}>
            <img
              key={theme.id}
              className="r_images slide_in"
              src={theme.boy}
              alt={`${theme.id} character`}
              style={{ border: `4px solid ${theme.border}` }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
