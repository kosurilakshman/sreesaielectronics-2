import React, { Fragment } from "react";
import accessories from "../../assets/coumputerAssets/products/accessories.webp";
import acer_laptop from "../../assets/coumputerAssets/products/acer_laptop.webp";
import asus_laptop from "../../assets/coumputerAssets/products/asus_monitor.webp";
import canon_printer from "../../assets/coumputerAssets/products/canon_printer.webp";
import dell_laptop from "../../assets/coumputerAssets/products/dell_laptoo.webp";
import desktop from "../../assets/coumputerAssets/products/desktop.webp";
import epson_printer from "../../assets/coumputerAssets/products/epson_printer.webp";
import epson_printer2 from "../../assets/coumputerAssets/products/epson_printer2.webp";
import hp_laptop from "../../assets/coumputerAssets/products/hp_laptop.webp";
import hp_monitor from "../../assets/coumputerAssets/products/hp_monitor.webp";
import spare_parts from "../../assets/coumputerAssets/products/spare_parts.webp";
import xerox_machine from "../../assets/coumputerAssets/products/xerox_machine.webp";

const Products = () => {
const communicationItems = [
  {
    image: hp_laptop,
    title: "HP Laptop",
    shortDescription:
      "Durable and stylish laptops for modern business needs.",
    features: [
      "High performance processors",
      "Long battery life",
      "Lightweight design",
      "Advanced security features",
    ],
  },
  {
    image: dell_laptop,
    title: "Dell Laptop",
    shortDescription:
      "Reliable laptops designed for professionals and students.",
    features: [
      "Powerful hardware configurations",
      "Enhanced security options",
      "Bright displays",
      "Robust build quality",
    ],
  },
  {
    image: acer_laptop,
    title: "Acer Laptop",
    shortDescription:
      "Affordable laptops ideal for students and casual users.",
    features: [
      "Good performance for price",
      "Portable design",
      "Energy efficient",
      "User-friendly interface",
    ],
  },
  {
    image: asus_laptop,
    title: "Asus Laptop",
    shortDescription:
      "Sleek design with immersive display and high speed.",
    features: [
      "High-speed processor",
      "Vivid display quality",
      "Lightweight chassis",
      "Great multimedia support",
    ],
  },
  {
    image: hp_monitor,
    title: "HP Monitor",
    shortDescription:
      "Ergonomic Full HD displays for comfortable work.",
    features: [
      "Full HD resolution",
      "Adjustable stand",
      "Wide viewing angles",
      "Low blue light technology",
    ],
  },
  {
    image: desktop,
    title: "Desktop",
    shortDescription:
      "Powerful desktops for business and intensive tasks.",
    features: [
      "High-performance CPUs",
      "Large storage options",
      "Multiple ports",
      "Upgradeable components",
    ],
  },
  {
    image: accessories,
    title: "Accessories",
    shortDescription:
      "Top-quality accessories like webcams and headsets.",
    features: [
      "HD webcams",
      "Noise-cancelling headsets",
      "Ergonomic keyboards",
      "Durable mice",
    ],
  },
  {
    image: canon_printer,
    title: "Canon Printer",
    shortDescription:
      "Commercial printers suitable for high-demand enterprises.",
    features: [
      "High-speed printing",
      "Wireless connectivity",
      "High resolution output",
      "Energy efficient",
    ],
  },
  {
    image: epson_printer,
    title: "Epson Printer",
    shortDescription:
      "Energy-efficient and wireless printers for offices and homes.",
    features: [
      "Wireless printing",
      "Compact design",
      "Low power consumption",
      "Easy to use",
    ],
  },
  {
    image: epson_printer2,
    title: "Epson Printer 2",
    shortDescription:
      "Compact printers designed for high-volume use with low maintenance.",
    features: [
      "Fast printing speeds",
      "Durable build",
      "Easy paper loading",
      "Low maintenance costs",
    ],
  },
  {
    image: xerox_machine,
    title: "Xerox Machine",
    shortDescription:
      "Efficient document reproduction for busy office environments.",
    features: [
      "High volume capacity",
      "Fast scanning and copying",
      "Energy-saving modes",
      "User-friendly interface",
    ],
  },
  {
    image: spare_parts,
    title: "Spare Parts",
    shortDescription:
      "Genuine parts to maintain optimal system performance.",
    features: [
      "Original manufacturer parts",
      "Wide compatibility",
      "Durable and reliable",
      "Easy replacement",
    ],
  },
];


  return (
    <Fragment>
      <h2 className="computers-product-heading">Our Products</h2>
      <div className="computers-product-cards-grid">
        {communicationItems.map((product, index) => (
         <div className="computers-banner-container" key={index}>
  <div className="computers-left-content">
    <h3 className="computers-title">{product.title}</h3>
    <p className="computers-short">{product.shortDescription}</p>
    <ul className="computers-features">
      {product.features.map((feature, idx) => (
        <li key={idx}>{feature}</li>
      ))}
    </ul>
    <a href="#" className="computers-cta-button">
      Read More
    </a>
  </div>
  <div className="computers-right-content">
    <img
      src={product.image}
      alt={product.title}
      className="computers-product-image"
    />
  </div>
</div>

        ))}
      </div>
    </Fragment>
  );
};

export default Products;
