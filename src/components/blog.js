import React from 'react';

import logo from '../assets/images/logo.png';
import newChills from '../assets/images/new-chills.png';
import berries from '../assets/images/berries.png';
import onDiet from '../assets/images/on-diet.png';

function Blog() {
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
              <ul className="primary">
                <li>
                  <a href="/product">Product</a>
                </li>
              </ul>
            </li>

            <li className="menu selected">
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
            <h1>Blog</h1>
          </div>
        </div>

        <div className="blog">
          <div className="featured">
            <ul>
              <li>
                <img src={newChills} alt="New Chills" />

                <div>
                  <h1>NEW CHILLS FOR SUMMER</h1>
                  <span>By Admin on November 28, 2023</span>

                  <p>
                    You can replace all this text with your own text. You can
                    remove any link to our website from this website template,
                    you're free to use this website template without linking back
                    to us. If you're having problems editing this website template.
                  </p>

                  <a href="/singlepost" className="more">
                    Read More
                  </a>
                </div>
              </li>

              <li>
                <img src={berries} alt="Berries" />

                <div>
                  <h1>BERRIES ON THE GROVE</h1>
                  <span>By Admin on November 28, 2023</span>

                  <p>
                    You can replace all this text with your own text. You can
                    remove any link to our website from this website template,
                    you're free to use this website template without linking back
                    to us. If you're having problems editing this website template.
                  </p>

                  <a href="/singlepost" className="more">
                    Read More
                  </a>
                </div>
              </li>
            </ul>

            <a href="/blog" className="load">
              Load More
            </a>
          </div>

          <div className="sidebar">
            <h1>Recent Posts</h1>

            <img src={onDiet} alt="On Diet" />

            <h2>ON THE DIET</h2>
            <span>By Admin on November 28, 2023</span>

            <p>
              You can replace all this text with your own text. You can remove
              any link to our website from this website template.
            </p>

            <a href="/singlepost" className="more">
              Read More
            </a>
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

export default Blog;