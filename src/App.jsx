
import React from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Products from "./components/Product/Products";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import Wishlist from "./components/Wishlist/Wishlist";
import Cart from "./components/Cart/Cart";

import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import UserProfile from "./components/UserProfile/UserProfile";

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

  // HALAMAN YANG SEDANG DIBUKA
  const [currentView, setCurrentView] = React.useState("shop");

  // HALAMAN SEBELUM PRODUCT DETAIL DIBUKA
  const [previousView, setPreviousView] = React.useState("shop");

  // =========================
  // CART STATE
  // =========================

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

  // =========================
  // WISHLIST STATE
  // =========================

  const [wishlistItems, setWishlistItems] = React.useState(() => {
    try {
      const savedWishlist = localStorage.getItem("shopsy-wishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch {
      return [];
    }
  });

  // =========================
  // AUTHENTICATION STATE
  // =========================

  // Semua akun yang sudah register
  const [users, setUsers] = React.useState(() => {
    try {
      const savedUsers = localStorage.getItem("shopsy-users");
      return savedUsers ? JSON.parse(savedUsers) : [];
    } catch {
      return [];
    }
  });

  // User yang sedang login
  const [currentUser, setCurrentUser] = React.useState(() => {
    try {
      const savedUser = localStorage.getItem("shopsy-current-user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // =========================
  // SAVE DATA TO LOCALSTORAGE
  // =========================

  React.useEffect(() => {
    localStorage.setItem("shopsy-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  React.useEffect(() => {
    localStorage.setItem(
      "shopsy-wishlist",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);

  React.useEffect(() => {
    localStorage.setItem("shopsy-users", JSON.stringify(users));
  }, [users]);

  React.useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        "shopsy-current-user",
        JSON.stringify(currentUser)
      );
    } else {
      localStorage.removeItem("shopsy-current-user");
    }
  }, [currentUser]);

  // =========================
  // COUNTERS
  // =========================

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlistItems.length;

  // =========================
  // NAVIGATION
  // =========================

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Pilih produk
  const handleSelectProduct = (product) => {
    setPreviousView(currentView);
    setSelectedProduct(product);
    scrollToTop();
  };

  // Kembali dari Product Detail
  const handleBackToShop = () => {
    setSelectedProduct(null);
    setCurrentView(previousView);
    scrollToTop();
  };

  // Buka halaman Shop
  const handleOpenShop = () => {
    setSelectedProduct(null);
    setCurrentView("shop");
    setSearchQuery("");
    scrollToTop();
  };

  // Buka Wishlist
  const handleOpenWishlist = () => {
    setSelectedProduct(null);
    setCurrentView("wishlist");
    scrollToTop();
  };

  // Buka Login
  const handleOpenLogin = () => {
    setSelectedProduct(null);
    setCurrentView("login");
    scrollToTop();
  };

  // Buka Register
  const handleOpenRegister = () => {
    setSelectedProduct(null);
    setCurrentView("register");
    scrollToTop();
  };

  // Buka Profile
  const handleOpenProfile = () => {
    if (!currentUser) {
      handleOpenLogin();
      return;
    }

    setSelectedProduct(null);
    setCurrentView("profile");
    scrollToTop();
  };

  // =========================
  // AUTHENTICATION FUNCTIONS
  // =========================

  // REGISTER
  const handleRegister = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const emailExists = users.some(
      (user) => user.email.toLowerCase() === normalizedEmail
    );

    if (emailExists) {
      return {
        success: false,
        message: "This email is already registered.",
      };
    }

    const newUser = {
      id: Date.now(),
      name,
      email: normalizedEmail,
      password,
      phone: "",
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];

    setUsers(updatedUsers);

    // Simpan daftar akun
    localStorage.setItem(
      "shopsy-users",
      JSON.stringify(updatedUsers)
    );

    // Jangan simpan password dalam session user
    const safeUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      createdAt: newUser.createdAt,
    };

    setCurrentUser(safeUser);
    setCurrentView("profile");
    scrollToTop();

    return { success: true };
  };

  // LOGIN
  const handleLogin = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();

    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === normalizedEmail &&
        user.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    const safeUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      phone: foundUser.phone || "",
      createdAt: foundUser.createdAt,
    };

    setCurrentUser(safeUser);
    setCurrentView("shop");
    scrollToTop();

    return { success: true };
  };

  // UPDATE PROFILE
  const handleUpdateProfile = ({ name, phone }) => {
    if (!currentUser) {
      return {
        success: false,
        message: "Please login first.",
      };
    }

    const updatedUsers = users.map((user) =>
      user.id === currentUser.id
        ? { ...user, name, phone }
        : user
    );

    const updatedCurrentUser = {
      ...currentUser,
      name,
      phone,
    };

    setUsers(updatedUsers);
    setCurrentUser(updatedCurrentUser);

    localStorage.setItem(
      "shopsy-users",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "shopsy-current-user",
      JSON.stringify(updatedCurrentUser)
    );

    return { success: true };
  };

  // CHANGE PASSWORD
  const handleChangePassword = (oldPassword, newPassword) => {
    if (!currentUser) {
      return {
        success: false,
        message: "Please login first.",
      };
    }

    const foundUser = users.find(
      (user) => user.id === currentUser.id
    );

    if (!foundUser || foundUser.password !== oldPassword) {
      return {
        success: false,
        message: "Your current password is incorrect.",
      };
    }

    const updatedUsers = users.map((user) =>
      user.id === currentUser.id
        ? { ...user, password: newPassword }
        : user
    );

    setUsers(updatedUsers);

    localStorage.setItem(
      "shopsy-users",
      JSON.stringify(updatedUsers)
    );

    return { success: true };
  };

  // LOGOUT
  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedProduct(null);
    setCurrentView("shop");
    setSearchQuery("");

    localStorage.removeItem("shopsy-current-user");

    scrollToTop();
  };

  // =========================
  // WISHLIST FUNCTIONS
  // =========================

  const handleToggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const alreadyExists = prev.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return prev.filter((item) => item.id !== product.id);
      }

      return [...prev, product];
    });
  };

  const isProductWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => item.id === productId
    );
  };

  const handleRemoveWishlist = (product) => {
    setWishlistItems((prev) =>
      prev.filter((item) => item.id !== product.id)
    );
  };

  // =========================
  // CART FUNCTIONS
  // =========================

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

    setCartOpen(true);
  };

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

  const handleCheckout = () => {
    setCartOpen(false);
    setOrderPopup(true);
  };

  const handleWishlistAddToCart = (product) => {
    const defaultSize =
      product.category === "Accessories" ? null : "M";

    const defaultColor = product.color || "Default";

    handleAddToCart(
      product,
      1,
      defaultSize,
      defaultColor
    );
  };

  // =========================
  // AOS ANIMATION
  // =========================

  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });

    AOS.refresh();
  }, []);

  // =========================
  // RENDER
  // =========================

  return (
    <div className="min-h-screen bg-white text-gray-900 duration-200 dark:bg-gray-900 dark:text-white">

      {/* NAVBAR */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectProduct={handleSelectProduct}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        onCartClick={() => setCartOpen(true)}
        onWishlistClick={handleOpenWishlist}
        onHomeClick={handleOpenShop}
        currentUser={currentUser}
        onLoginClick={handleOpenLogin}
        onProfileClick={handleOpenProfile}
        onLogout={handleLogout}
      />

      {/* PRODUCT DETAIL */}
      {selectedProduct ? (
        <ProductDetail
          key={selectedProduct.id}
          product={selectedProduct}
          onBack={handleBackToShop}
          onAddToCart={handleAddToCart}
          cartCount={cartCount}
          isWishlisted={isProductWishlisted(selectedProduct.id)}
          onToggleWishlist={() =>
            handleToggleWishlist(selectedProduct)
          }
        />
      ) : currentView === "login" ? (

        <Login
          onLogin={handleLogin}
          onRegisterClick={handleOpenRegister}
          onHomeClick={handleOpenShop}
        />

      ) : currentView === "register" ? (

        <Register
          onRegister={handleRegister}
          onLoginClick={handleOpenLogin}
          onHomeClick={handleOpenShop}
        />

      ) : currentView === "profile" ? (

        currentUser ? (
          <UserProfile
            user={currentUser}
            onUpdateProfile={handleUpdateProfile}
            onChangePassword={handleChangePassword}
            onLogout={handleLogout}
            onBack={handleOpenShop}
          />
        ) : (
          <Login
            onLogin={handleLogin}
            onRegisterClick={handleOpenRegister}
            onHomeClick={handleOpenShop}
          />
        )

      ) : currentView === "wishlist" ? (

        <Wishlist
          wishlistItems={wishlistItems}
          onRemove={handleRemoveWishlist}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleWishlistAddToCart}
          onBack={handleOpenShop}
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
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
          />

          <TopProducts
            handleOrderPopup={() => setCartOpen(true)}
          />

          <Banner />

          <Subscribe />

          <Products
            showControls={false}
            onSelectProduct={handleSelectProduct}
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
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
