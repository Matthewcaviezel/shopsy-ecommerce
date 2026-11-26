
import React from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Products from "./components/Product/Products";

import AOS from "aos";
import "aos/dist/aos.css";

import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";

const App = () => {

  const [orderPopup, setOrderPopup] = React.useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = React.useState("");

  // Order Popup
  const handleOrderPopup = () => {
    setOrderPopup((prev) => !prev);
  };

  // AOS Animation
  React.useEffect(() => {

    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });

    AOS.refresh();

  }, []);

  return (

    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">

      {/* NAVBAR */}

      <Navbar
        handleOrderPopup={handleOrderPopup}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* HERO */}

      <Hero
        handleOrderPopup={handleOrderPopup}
      />

      {/* PRODUCTS WITH CATEGORY FILTER */}

      <Products
        searchQuery={searchQuery}
        sectionId="products"
        showControls={true}
      />

      {/* TOP PRODUCTS */}

      <TopProducts
        handleOrderPopup={handleOrderPopup}
      />

      {/* BANNER */}

      <Banner />

      {/* SUBSCRIBE */}

      <Subscribe />

      {/* SECOND PRODUCTS */}

      <Products
        showControls={false}
      />

      {/* TESTIMONIALS */}

      <Testimonials />

      {/* FOOTER */}

      <Footer />

      {/* POPUP */}

      <Popup
        orderPopup={orderPopup}
        setOrderPopup={setOrderPopup}
      />

    </div>
  );
};

export default App;
