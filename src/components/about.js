import React from 'react';

import logo from '../assets/images/logo.png';
import aboutHeader from '../assets/images/bg-header-about.jpg';

function About() {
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

            <li className="menu selected">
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

      <div id="body">
        <div className="header">
          <div>
            <h1>About</h1>
          </div>
        </div>

        <div className="body">
          <img src={aboutHeader} alt="About Header" />
        </div>

        <div className="footer">
          <div className="sidebar">
            <h1>Be Part of Our Community</h1>
            <p>
              If you’re experiencing issues or having concerns about this website
              template, join the discussion{' '}
              <a href="http://www.freewebsitetemplates.com/forums/">
                on our forum
              </a>{' '}
              and meet other people in the community who share the same interests.
            </p>
          </div>

          <div className="article">
            <h1>We Have Free Templates For Everyone</h1>

            <p>
              Our website templates are created with inspiration, checked for
              quality and originality and meticulously sliced and coded.
              What’s more, they’re absolutely free! You can do a lot with them.
              You can modify them.
            </p>

            <p>
              You can use them to design websites for clients, so long as you
              agree with the{' '}
              <a href="http://www.freewebsitetemplates.com/about/terms/">
                Terms of Use
              </a>.
              You can even remove all our links if you want to.
            </p>

            <h1>We Have More Templates For You</h1>

            <p>
              Looking for more templates? Just browse through all our{' '}
              <a href="http://www.freewebsitetemplates.com/">
                Free Website Templates
              </a>.
              But if you can’t find any website templates you can use, try our{' '}
              <a href="http://www.freewebsitetemplates.com/freewebdesign/">
                Free Web Design
              </a>{' '}
              service and tell us all about it. We love a good challenge!
            </p>

            <h1>Template Details</h1>

            <span>Design Version 2.</span>
            <span>Code Version 1.</span>

            <p>
              Website Template details, discussion and updates for this{' '}
              <a href="http://www.freewebsitetemplates.com/discuss/frozenyogurtshop/">
                Frozen Yogurt Shop Website Template
              </a>.
            </p>

            <p>
              Website Template design by{' '}
              <a href="http://www.freewebsitetemplates.com/">
                Free Website Templates
              </a>.
            </p>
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

export default About;