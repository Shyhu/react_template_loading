import React from 'react';

import logo from '../assets/images/logo.png';

import kiwi from '../assets/images/kiwi.jpg';
import mango from '../assets/images/mango.jpg';
import cantaloupe from '../assets/images/cantaloupe.jpg';

import blackberry from '../assets/images/blackberry.jpg';
import strawberry from '../assets/images/strawberry.jpg';
import blueberry from '../assets/images/blueberry.jpg';

import grapes from '../assets/images/grapes.jpg';
import greenApple from '../assets/images/green-apple.jpg';
import pineapple from '../assets/images/pineapple.jpg';

function Product() {
  return (
    <div id="page">
      <div id="header">
        <div>
          <a href="/" className="logo">
            <img src={logo} alt="Logo" />
          </a>

          <ul id="navigation">
            <li>
              <a href="/">Home</a>
            </li>

            <li className="menu">
              <a href="/about">About</a>

              <ul id="selected" className="primary">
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

      <div id="body">
        <div className="header">
          <div>
            <h1>Products</h1>
          </div>
        </div>

        <div>
          <ul>
            <li>
              <h1>All Time Classic</h1>
              <p>
                This website template has been designed by
                freewebsitetemplates.com for you, for free.
              </p>
            </li>

            <li>
              <img src={kiwi} alt="Kiwi" />
              <h2>Kiwi</h2>
            </li>

            <li>
              <img src={mango} alt="Mango" />
              <h2>Mango</h2>
            </li>

            <li>
              <img src={cantaloupe} alt="Cantaloupe" />
              <h2>Cantaloupe</h2>
            </li>
          </ul>

          <ul>
            <li>
              <h1>Berry Special</h1>
              <p>
                This website template has been designed by
                freewebsitetemplates.com for you, for free.
              </p>
            </li>

            <li>
              <img src={blackberry} alt="Blackberry" />
              <h2>Blackberry</h2>
            </li>

            <li>
              <img src={strawberry} alt="Strawberry" />
              <h2>Strawberry</h2>
            </li>

            <li>
              <img src={blueberry} alt="Blueberry" />
              <h2>Blueberry</h2>
            </li>
          </ul>

          <ul>
            <li>
              <h1>Fruit Blast</h1>
              <p>
                This website template has been designed by
                freewebsitetemplates.com for you, for free.
              </p>
            </li>

            <li>
              <img src={grapes} alt="Grapes" />
              <h2>Grapes</h2>
            </li>

            <li>
              <img src={greenApple} alt="Green Apple" />
              <h2>Green Apple</h2>
            </li>

            <li>
              <img src={pineapple} alt="Pineapple" />
              <h2>Pineapple</h2>
            </li>
          </ul>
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

export default Product;