import React from "react";
import img_1 from "../../assets/solutionAssets/solutionImg-1.webp"
import img_2 from "../../assets/solutionAssets/solutionImg-2.webp"
import img_3 from "../../assets/solutionAssets/solutionImg-3.webp"
import img_4 from "../../assets/solutionAssets/solutionImg-4.webp"
import img_5 from "../../assets/solutionAssets/solutionImg-5.webp"
import "../../styles/Solutions.css"
 
 
 
 
const SolutionProducts= () => {
const products = [
  {
    image: img_1,
    title: "Home Automation System",
    shortDescription: "Wireless 50 Hz single phase WiFi touch switch, 2-meter cable.",
    features: [
      "Wireless connectivity",
      "50 Hz single phase power",
      "WiFi touch switch control",
      "2-meter cable length",
      "Easy installation"
    ]
  },
  {
    image: img_2,
    title: "Meet-2 AI-Powered 4K Webcam with 1/2' Sensor, AI Framing",
    shortDescription: "4K webcam with AI framing, autofocus, and built-in microphone.",
    features: [
      "4K Ultra HD resolution",
      "AI-powered face framing",
      "Autofocus lens",
      "Built-in microphone",
      "USB plug and play"
    ]
  },
  {
    image: img_3,
    title: "BTA 550 Wireless Bluetooth",
    shortDescription: "Portable 30W Bluetooth PA speaker with rechargeable battery.",
    features: [
      "Wireless Bluetooth connectivity",
      "30 Watt power output",
      "Portable design",
      "Rechargeable battery",
      "Clear sound quality"
    ]
  },
  {
    image: img_4,
    title: "Canon Virtual Reality",
    shortDescription: "Dual-lens 3D VR recorder with ultra-clear resolution and compact design.",
    features: [
      "Dual-lens 3D VR recording",
      "High resolution support",
      "Compact and lightweight",
      "Easy to use interface",
      "Supports multiple VR formats"
    ]
  },
  {
    image: img_5,
    title: "Digital Signage",
    shortDescription: "32-inch digital advertising standee with USB and HDMI ports.",
    features: [
      "32-inch high-resolution display",
      "Supports USB and HDMI inputs",
      "Bright and vivid colors",
      "Remote content management",
      "Energy efficient"
    ]
  },
];
 
 
  return (
    <>
      <h2 className="solution-product-heading">Our Products</h2>
      <div className="solution-product-cards-grid">
        {products.map((product, index) => (
         <div className="solution-banner-container" key={index}>
  <div className="solution-left-content">
    <h3 className="solution-title">{product.title}</h3>
    <p className="solution-short">{product.shortDescription}</p>
    <ul className="solution-features">
      {product.features.map((feature, idx) => (
        <li key={idx}>{feature}</li>
      ))}
    </ul>
    <a href="#" className="solution-cta-button">Read More</a>
  </div>
  <div className="solution-right-content">
    <img
      src={product.image}
      alt={product.title}
      className="solution-product-image"
    />
  </div>
</div>
 
        ))}
      </div>
    </>
  );
};
 
export default SolutionProducts;