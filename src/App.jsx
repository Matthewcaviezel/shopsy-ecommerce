
import React from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Products from "./components/Product/Products";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import Cart from "./components/Cart/Cart";

import AOS from "aos";
import "aos/dist/aos.css";

import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";

const App = () => {
  const [searchQuery, setSearchQuery] = React.useState("");

  const [selectedProduct, setSelectedProduct] = React.useState(null);

  const [cartItems, setCartItems] = React.useState(() => {
    try {
      const savedCart = localStorage.getItem("shopsy-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = React.useState(false);
  const [orderPopup, setOrderPopup] = React.useState(false);

  // Simpan Cart ke LocalStorage
  React.useEffect(() => {
    localStorage.setItem("shopsy-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Total jumlah produk dalam Cart
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Pilih produk
  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Kembali ke Shop
  const handleBackToShop = () => {
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Tambah produk ke Cart
  const handleAddToCart = (
    product,
    quantity = 1,
    size = "",
    color = ""
  ) => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) =>
          item.id === product.id &&
          item.selectedSize === (size || "") &&
          item.selectedColor === (color || "")
      );

      if (existingItem) {
        return prev.map((item) =>
          item === existingItem
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          quantity,
          selectedSize: size || "",
          selectedColor: color || "",
        },
      ];
    });

    // Buka Cart setelah Add to Cart
    setCartOpen(true);
  };

  // Tambah quantity
  const handleIncrease = (selectedItem) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === selectedItem.id &&
        item.selectedSize === selectedItem.selectedSize &&
        item.selectedColor === selectedItem.selectedColor
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Kurangi quantity
  const handleDecrease = (selectedItem) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === selectedItem.id &&
          item.selectedSize === selectedItem.selectedSize &&
          item.selectedColor === selectedItem.selectedColor
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Hapus produk
  const handleRemoveItem = (selectedItem) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === selectedItem.id &&
            item.selectedSize === selectedItem.selectedSize &&
            item.selectedColor === selectedItem.selectedColor
          )
      )
    );
  };

  // Checkout
  const handleCheckout = () => {
    setCartOpen(false);
    setOrderPopup(true);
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
    <div className="min-h-screen bg-white text-gray-900 duration-200 dark:bg-gray-900 dark:text-white">

      {/* NAVBAR */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectProduct={handleSelectProduct}
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
      />

      {/* PRODUCT DETAIL OR HOME */}
      {selectedProduct ? (
        <ProductDetail
          key={selectedProduct.id}
          product={selectedProduct}
          onBack={handleBackToShop}
          onAddToCart={handleAddToCart}
          cartCount={cartCount}
        />
      ) : (
        <>
          <Hero
            handleOrderPopup={() => setCartOpen(true)}
          />

          <Products
            searchQuery={searchQuery}
            sectionId="products"
            showControls={true}
            onSelectProduct={handleSelectProduct}
          />

          <TopProducts
            handleOrderPopup={() => setCartOpen(true)}
          />

          <Banner />

          <Subscribe />

          <Products
            showControls={false}
            onSelectProduct={handleSelectProduct}
          />

          <Testimonials />

          <Footer />
        </>
      )}

      {/* SHOPPING CART */}
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* CHECKOUT POPUP */}
      <Popup
        orderPopup={orderPopup}
        setOrderPopup={setOrderPopup}
        cartItems={cartItems}
      />
    </div>
  );
};

export default App;
