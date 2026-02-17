import React from "react";
import "../styles/mainPage.css";
import flipkart from "../assets/flipkart_logo.png";
import amazon from "../assets/amazon_logo.png";
import shoes from "../assets/shoe_image.png";

function MainPage() {
  return (
    <>
      <div className="mainpage-container">
        <div className="mainpage-content">
          <h1>YOUR FEET DESERVE THE BEST</h1>
          <p>
            YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR
            SHOES. YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH
            OUR SHOES.
          </p>
          <div className="buttons-container">
            <button className="shop-now-button">Shop Now</button>
            <button className="category">Category</button>
          </div>
          <p className="available">Also Available On</p>
          <div className="social-icons">
            <img src={flipkart} alt="Flipkart Logo" className="flipkart-img" />
            <img src={amazon} alt="Amazon Logo" className="amazon-img"/>
          </div>
        </div>
        <div className="mainpage-img">
            <img src={shoes} alt="Shoe Image" />
        </div>
      </div>
    </>
  );
}

export default MainPage;
