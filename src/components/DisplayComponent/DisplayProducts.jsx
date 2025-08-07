import React, { Fragment } from "react";
import img_1 from "../../assets/DisplaysAssests/displayImg-1.webp"
import img_2 from "../../assets/DisplaysAssests/displayImg-2.webp"
import img_3 from "../../assets/DisplaysAssests/displayImg-3.webp"
import img_4 from "../../assets/DisplaysAssests/displayImg-4.webp"
import img_5 from "../../assets/DisplaysAssests/displayImg-5.webp"
import '../../styles/Displays.css'
 
 
 
 
const DisplayProducts= () => {
const products = [
  {
    image: img_1,
    title: "Leg tv 75 Inch Interactive Flat Panel",
    smallDescription: "Android 14 Smart Digital Board with 8 GB RAM and 256 GB ROM.",
    features: [
      "75 Inch Interactive Display",
      "Multitouch Screen",
      "Ideal for Classroom and Office Use"
    ],
  },
  {
    image: img_2,
    title: "Standee 43 inch Half Glass",
    smallDescription: "HD Screen Led Kiosk Floor Stand for Restaurants and Exhibitions.",
    features: [
      "43 Inch Half Glass Display",
      "Floor Stand Design",
      "Suitable for Corporate and Shopping Malls"
    ],
  },
  {
    image: img_3,
    title: "Kisoo Standeee 43 Inch",
    smallDescription: "Full HD Resolution Screens with 1 Year Warranty.",
    features: [
      "43 Inch Full HD Screen",
      "Durable Build",
      "Perfect for Advertising in Malls and Airports"
    ],
  },
  {
    image: img_4,
    title: "HD Interactive Panel 16:9 Floor Standing and Wall Mount Digital Signage Displays",
    smallDescription: "Built-In CMS with Crisp Video Quality and Long Life.",
    features: [
      "16:9 Aspect Ratio",
      "Floor Standing & Wall Mount Options",
      "Wide Application Usage"
    ],
  },
  {
    image: img_5,
    title: "Alluminium Rollup Standee 3 * 6 feet",
    smallDescription: "Perfect for Advertising and Trade Shows.",
    features: [
      "3 x 6 Feet Aluminum Frame",
      "Easy to Roll Up and Carry",
      "Ideal for Exhibitions"
    ],
  },
];
 
 
  return (
    <Fragment>
      <h2 className="display-product-heading">Our Products</h2>
     <div className="display-product-cards-grid">
  {products.map((product, index) => (
    <div className="display-banner-container" key={index}>
      <div className="display-left-content">
        <h3 className="display-title">{product.title}</h3>
        <p className="display-short">{product.shortDescription}</p>
        <ul className="display-features">
          {product.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
        <a href="#" className="display-cta-button">
          Read More
        </a>
      </div>
      <div className="display-right-content">
        <img
          src={product.image}
          alt={product.title}
          className="display-product-image"
        />
      </div>
    </div>
  ))}
</div>
 
    </Fragment>
  );
};
 
export default DisplayProducts;