import React from 'react';

import logo from '../assets/images/logo.png';
import bgHome from '../assets/images/bg-home.jpg';
import yogurt from '../assets/images/yogurt.jpg';

function Home() {
  return (
    <div id="page">
      <div id="header">
        <div>
          <a href="/" className="logo">
            <img src={logo} alt="Logo" />
          </a>

          <ul id="navigation">
            <li className="selected">
              <a href="/">Home</a>
            </li>

            <li className="menu">
              <a href="/about">About</a>
              <ul className="primary">
                <li>
                  <a href="/product">Product</a>
                </li>
              </ul>
            </li>

            <li className="menu">
              <a href="/blog">Blog</a>
              <ul className="secondary">
                <li>
                  <a href="/singlepost">Single Post</a>
                </li>
              </ul>
            </li>

            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>

      <div id="body" className="home">
        <div className="header">
          <img src={bgHome} alt="Background Home" />

          <div>
            <a href="/product">Freeze Delight</a>
          </div>
        </div>

        <div className="body">
          <div>
            <div>
              <h1>NEW PRODUCT</h1>
              <h2>The Twist of Healthy Yogurt</h2>

              <p>
                This website template has been designed by
                freewebsitetemplates.com for you, for free. You can replace all
                this text with your own text.
              </p>
            </div>

            <img src={yogurt} alt="Yogurt" />
          </div>
        </div>

        <div className="footer">
          <div>
            <ul>
              <li>
                <a href="/product" className="product"></a>
                <h1>PRODUCTS</h1>
              </li>

              <li>
                <a href="/about" className="about"></a>
                <h1>OUR STORY</h1>
              </li>

              <li>
                <a href="/product" className="flavor"></a>
                <h1>FLAVORS</h1>
              </li>

              <li>
                <a href="/contact" className="contact"></a>
                <h1>OUR LOCATION</h1>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div id="footer">
        <div>
          <div className="connect">
            <a
              href="http://freewebsitetemplates.com/go/facebook/"
              className="facebook"
            >
              facebook
            </a>

            <a
              href="http://freewebsitetemplates.com/go/twitter/"
              className="twitter"
            >
              twitter
            </a>

            <a
              href="http://freewebsitetemplates.com/go/googleplus/"
              className="googleplus"
            >
              googleplus
            </a>

            <a
              href="http://pinterest.com/fwtemplates/"
              className="pinterest"
            >
              pinterest
            </a>
          </div>

          <p>&copy; 2023 Freeeze. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;