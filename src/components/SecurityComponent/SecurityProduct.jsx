import React, { Fragment } from "react";
import img_1 from "../../assets/securityAssests/securityImg-1.webp";
import img_2 from "../../assets/securityAssests/securityImg-2.webp";
import img_3 from "../../assets/securityAssests/securityImg-3.webp";
import img_4 from "../../assets/securityAssests/securityImg-4.webp";
import img_5 from "../../assets/securityAssests/securityImg-5.webp";
import '../../styles/Security.css';
 
const SecurityProducts = () => {
 const products = [
  {
    image: img_1,
    title: "CP PLUS Weatherproof Outdoor Wired Bullet Security Camera",
    shortDescription: "Outdoor bullet camera with wide-angle and HD recording.",
    features: [
      "2.4 MP Full HD resolution",
      "3.6mm wide-angle lens",
      "Weatherproof design",
      "D-WDR support"
    ]
  },
  {
    image: img_2,
    title: "HIKVISION Analog Video Intercom System",
    shortDescription: "Analog video door phone with LCD and built-in mic.",
   
    features: [
      "7-inch TFT LCD screen",
      "Built-in mic and speaker",
      "1080P video quality",
      "Noise echo cancellation"
    ]
  },
  {
    image: img_3,
    title: "Stainless Steel H6 Smart Door Lock",
    shortDescription: "Multi-unlock smart lock with 2-year warranty.",
 
    features: [
      "Fingerprint unlock",
      "Passcode and card access",
      "Bluetooth and OTP support",
      "2-year warranty"
    ]
  },
  {
    image: img_4,
    title: "Team Office Z305W Biometric Attendance Device",
    shortDescription: "Cloud-based attendance device with Wi-Fi.",
    description:
      "Team Office Z305W Biometric Attendance Device with Cloud and Wi-Fi Supported",
    features: [
      "Biometric scanning",
      "Wi-Fi enabled",
      "Cloud data sync",
      "Compact design"
    ]
  },
  {
    image: img_5,
    title: "Hikvision DS-KIS204T (Villa Analog Kit)",
    shortDescription: "Analog video door phone kit for villas.",
    features: [
      "Analog intercom kit",
      "Compatible with RJ45",
      "Clear video display",
      "Ideal for villas"
    ]
  }
];
 
 
  return (
    <Fragment>
      <h2 className="security-product-heading">Our Products</h2>
      <div className="security-product-cards-grid">
        {products.map((product, index) => (
          <div className="security-banner-container" key={index}>
  <div className="security-left-content">
    <h3 className="security-title">{product.title}</h3>
    <p className="security-short">{product.shortDescription}</p>
    <ul className="security-features">
      {product.features.map((feature, idx) => (
        <li key={idx}>{feature}</li>
      ))}
    </ul>
    <a href="#" className="security-cta-button">Read  More</a>
  </div>
  <div className="security-right-content">
    <img
      src={product.image}
      alt={product.title}
      className="security-product-image"
    />
  </div>
</div>
 
        ))}
      </div>
    </Fragment>
  );
};
 
export default SecurityProducts;
 