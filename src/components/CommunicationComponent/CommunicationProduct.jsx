import React, { Fragment } from "react";
import img_1 from "../../assets/CommunicationAssests/communicationImg-1.webp";
import img_2 from "../../assets/CommunicationAssests/communicationImg-2.webp";
import img_3 from "../../assets/CommunicationAssests/communicationImg-3.webp";
import img_4 from "../../assets/CommunicationAssests/communicationImg-4.webp";
import img_5 from "../../assets/CommunicationAssests/communicationImg-5.webp";
import img_6 from "../../assets/CommunicationAssests/communicationImg-6.webp";
import "../../styles/Communications.css";
 
const CommunicationProducts = () => {
  const products = [
    {
      image: img_1,
      title: "FXI MP-722 Megaphone Speaker",
      shortDescription: "Portable megaphone with siren and Bluetooth.",
      features: [
        "300W power output",
        "Type-C charging support",
        "13 pre-recorded tones",
        "Foldable handle & dual battery"
      ]
    },
    {
      image: img_2,
      title: "MZ M62VP (Multimedia Digital Player)",
      shortDescription: "Digital PA system with Bluetooth connectivity.",
      features: [
        "5W power output",
        "Bluetooth-enabled",
        "Indoor/Outdoor use",
        "Public announcement ready"
      ]
    },
    {
      image: img_3,
      title: "BTA 550 Wireless Bluetooth",
      shortDescription: "30W portable wireless PA speaker.",
      features: [
        "Wireless Bluetooth",
        "30W output",
        "Portable design",
        "Clear sound for public address"
      ]
    },
    {
      image: img_4,
      title: "G10 Coded Landline Phone",
      shortDescription: "Desk/wall mountable landline with LED ringer.",
      features: [
        "3-step ringer control",
        "LED indication",
        "Flash/Redial options",
        "TEC certified"
      ]
    },
    {
      image: img_5,
      title: "M59 Caller ID Corded Landline Phone",
      shortDescription: "Classic landline with speakerphone and LCD.",
      features: [
        "16-digit LCD with contrast control",
        "One-touch memory buttons",
        "Music on hold",
        "Speakerphone functionality"
      ]
    },
    {
      image: img_6,
      title: "Portable Mini Voice Amplifier",
      shortDescription: "Rechargeable 10W amplifier for voice projection.",
      features: [
        "2200mAh battery",
        "Compact design",
        "Rechargeable",
        "Ideal for teachers/trainers"
      ]
    }
  ];
 
  return (
    <Fragment>
      <h2 className="communication-product-heading">Our Products</h2>
      <div className="communication-product-cards-grid">
        {products.map((product, index) => (
          <div className="communication-banner-container" key={index}>
            <div className="communication-left-content">
              <h3 className="communication-title">{product.title}</h3>
              <p className="communication-short">{product.shortDescription}</p>
              <ul className="communication-features">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <a href="#" className="communication-cta-button">Read More</a>
            </div>
            <div className="communication-right-content">
              <img
                src={product.image}
                alt={product.title}
                className="communication-product-image"
              />
            </div>
          </div>
        ))}
      </div>
    </Fragment>
  );
};
 
export default CommunicationProducts;