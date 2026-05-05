import React from 'react';

import logo from '../assets/images/logo.png';
import checkIn from '../assets/images/check-in.png';

function Contact() {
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

            <li className="menu">
              <a href="/blog">Blog</a>
              <ul className="secondary">
                <li>
                  <a href="/singlepost">Single Post</a>
                </li>
              </ul>
            </li>

            <li className="selected">
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>

      <div id="body" className="contact">
        <div className="header">
          <div>
            <h1>Contact</h1>
          </div>
        </div>

        <div className="body">
          <div>
            <div>
              <img src={checkIn} alt="Check In" />

              <h1>UNIT 0123, ABC BUILDING, BUSINESS PARK</h1>

              <p>
                If you're having problems editing this website template, then
                don't hesitate to ask for help on the Forums.
              </p>
            </div>
          </div>
        </div>

        <div className="footer">
          <div className="contact">
            <h1>INQUIRY FORM</h1>

            <form>
              <input type="text" name="name" placeholder="Name" />

              <input type="email" name="email" placeholder="Email" />

              <input type="text" name="subject" placeholder="Subject" />

              <textarea
                name="message"
                cols="50"
                rows="7"
                placeholder="Share your thoughts"
              ></textarea>

              <input type="submit" value="Send" id="submit" />
            </form>
          </div>

          <div className="section">
            <h1>WE’D LOVE TO HEAR FROM YOU.</h1>

            <p>
              If you're having problems editing this website template, then
              don't hesitate to ask for help on the Forums.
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

export default Contact;