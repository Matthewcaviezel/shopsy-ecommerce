
import React from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

// Main Components
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Products from "./components/Product/Products";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import Wishlist from "./components/Wishlist/Wishlist";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";

// Order Components
import OrderHistory from "./components/OrderHistory/OrderHistory";
import OrderTracking from "./components/OrderTracking/OrderTracking";

// Authentication Components
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import ForgotPassword from "./components/Auth/ForgotPassword";
import UserProfile from "./components/Auth/UserProfile";
import UpdatePassword from "./components/Auth/UpdatePassword";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

// Animation
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {
  const navigate = useNavigate();

  // =========================
  // GENERAL STATE
  // =========================

  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedProduct, setSelectedProduct] = React.useState(null);

  const [currentView, setCurrentView] = React.useState("shop");
  const [previousView, setPreviousView] = React.useState("shop");

  const [orderPopup, setOrderPopup] = React.useState(false);

  // =========================
  // LOCAL STORAGE HELPER
  // =========================

  const getLocalStorageData = (key, fallback = []) => {
    try {
      const savedData = localStorage.getItem(key);

      if (!savedData) return fallback;

      const parsedData = JSON.parse(savedData);

      return parsedData ?? fallback;
    } catch (error) {
      console.error(`Failed to read ${key}:`, error);
      return fallback;
    }
  };

  // =========================
  // CART STATE
  // =========================

  const [cartItems, setCartItems] = React.useState(() => {
    const savedCart = getLocalStorageData("shopsy-cart");
    return Array.isArray(savedCart) ? savedCart : [];
  });

  const [cartOpen, setCartOpen] = React.useState(false);

  React.useEffect(() => {
    localStorage.setItem(
      "shopsy-cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  const cartCount = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0
  );

  // =========================
  // WISHLIST STATE
  // =========================

  const [wishlistItems, setWishlistItems] = React.useState(() => {
    const savedWishlist = getLocalStorageData("shopsy-wishlist");
    return Array.isArray(savedWishlist) ? savedWishlist : [];
  });

  React.useEffect(() => {
    localStorage.setItem(
      "shopsy-wishlist",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);

  const wishlistCount = wishlistItems.length;

  // =========================
  // ORDER STATE
  // =========================

  const [orders, setOrders] = React.useState(() => {
    const savedOrders = getLocalStorageData("shopsy-orders");
    return Array.isArray(savedOrders) ? savedOrders : [];
  });

  React.useEffect(() => {
    localStorage.setItem(
      "shopsy-orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  // =========================
  // NOTIFICATION STATE
  // =========================

  const [notifications, setNotifications] = React.useState(() => {
    const savedNotifications = getLocalStorageData(
      "shopsy-notifications"
    );

    return Array.isArray(savedNotifications)
      ? savedNotifications
      : [];
  });

  React.useEffect(() => {
    localStorage.setItem(
      "shopsy-notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  // =========================
  // NOTIFICATION FUNCTIONS
  // =========================

  const addNotification = (notification) => {
    const newNotification = {
      id: `NOTIF-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 7)}`,
      date: new Date().toISOString(),
      read: false,
      ...notification,
    };

    setNotifications((prev) => [
      newNotification,
      ...prev,
    ]);
  };

  const handleMarkAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const handleDeleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter(
        (notification) => notification.id !== id
      )
    );
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleNotificationClick = (notification) => {
    if (notification.orderId) {
      handleMarkAsRead(notification.id);

      navigate(`/orders/${notification.orderId}`);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // =========================
  // ORDER FUNCTIONS
  // =========================

  const handlePlaceOrder = (order) => {
    try {
      const savedOrders = getLocalStorageData(
        "shopsy-orders"
      );

      if (!Array.isArray(savedOrders)) {
        throw new Error("Invalid order data");
      }

      const updatedOrders = [
        order,
        ...savedOrders.filter(
          (item) => item.id !== order.id
        ),
      ];

      // Save order immediately
      localStorage.setItem(
        "shopsy-orders",
        JSON.stringify(updatedOrders)
      );

      setOrders(updatedOrders);

      // Create notification
      const formattedTotal = new Intl.NumberFormat(
        "id-ID",
        {
          style: "currency",
          currency: "IDR",
          maximumFractionDigits: 0,
        }
      ).format(order.total || 0);

      addNotification({
        type: "order",
        title: "Order Placed Successfully!",
        message: `Your order ${order.id} has been placed. Total payment: ${formattedTotal}.`,
        orderId: order.id,
      });

      // Clear cart
      setCartItems([]);

      return true;
    } catch (error) {
      console.error("Failed to save order:", error);

      alert(
        "Unable to save your order. Please try again."
      );

      return false;
    }
  };

  // =========================
  // UPDATE ORDER STATUS
  // =========================

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const statusMessages = {
      Processing: {
        title: "Order Processing",
        message: "Your order is now being processed.",
      },

      Shipped: {
        title: "Order Shipped!",
        message:
          "Your package has been handed over to the delivery service.",
      },

      Delivered: {
        title: "Order Delivered!",
        message:
          "Your package has been delivered successfully.",
      },
    };

    const updatedAt = new Date().toISOString();

    const targetOrder = orders.find(
      (order) => order.id === orderId
    );

    if (!targetOrder) return;

    // Prevent duplicate status update
    if (targetOrder.status === newStatus) return;

    const previousHistory = Array.isArray(
      targetOrder.statusHistory
    )
      ? targetOrder.statusHistory
      : [
          {
            status: targetOrder.status || "Processing",
            date: targetOrder.date || updatedAt,
          },
        ];

    const updatedOrder = {
      ...targetOrder,
      status: newStatus,
      statusHistory: [
        ...previousHistory,
        {
          status: newStatus,
          date: updatedAt,
        },
      ],
    };

    const updatedOrders = orders.map((order) =>
      order.id === orderId ? updatedOrder : order
    );

    try {
      localStorage.setItem(
        "shopsy-orders",
        JSON.stringify(updatedOrders)
      );

      setOrders(updatedOrders);

      const notificationInfo = statusMessages[newStatus];

      if (notificationInfo) {
        addNotification({
          type: "shipping",
          title: notificationInfo.title,
          message: `${notificationInfo.message} Order ID: ${orderId}`,
          orderId,
        });
      }
    } catch (error) {
      console.error("Failed to update order status:", error);
      alert("Unable to update order status.");
    }
  };

  // =========================
  // ORDER NAVIGATION
  // =========================

  const handleOpenOrders = () => {
    setCartOpen(false);
    setSelectedProduct(null);
    setCurrentView("shop");

    navigate("/orders");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleViewOrders = () => {
    setCartOpen(false);
    navigate("/orders");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleTrackOrder = (orderId) => {
    navigate(`/orders/${orderId}`);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // PRODUCT NAVIGATION
  // =========================

  const handleSelectProduct = (product) => {
    setPreviousView(currentView);
    setSelectedProduct(product);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleBackToShop = () => {
    setSelectedProduct(null);
    setCurrentView(previousView);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleOpenShop = () => {
    setSelectedProduct(null);
    setCurrentView("shop");
    setSearchQuery("");
    setCartOpen(false);

    navigate("/");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleOpenWishlist = () => {
    setSelectedProduct(null);
    setCurrentView("wishlist");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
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
        return prev.filter(
          (item) => item.id !== product.id
        );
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

  const handleWishlistAddToCart = (product) => {
    const defaultSize =
      product.category === "Accessories" ? "" : "M";

    const defaultColor = product.color || "Default";

    handleAddToCart(
      product,
      1,
      defaultSize,
      defaultColor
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
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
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
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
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

  // =========================
  // CHECKOUT FUNCTIONS
  // =========================

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    setCartOpen(false);
    navigate("/checkout");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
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
  // SHOP PAGE CONTENT
  // =========================

  const ShopPage = () => {
    if (selectedProduct) {
      return (
        <ProductDetail
          key={selectedProduct.id}
          product={selectedProduct}
          onBack={handleBackToShop}
          onAddToCart={handleAddToCart}
          cartCount={cartCount}
          isWishlisted={isProductWishlisted(
            selectedProduct.id
          )}
          onToggleWishlist={() =>
            handleToggleWishlist(selectedProduct)
          }
        />
      );
    }

    if (currentView === "wishlist") {
      return (
        <Wishlist
          wishlistItems={wishlistItems}
          onRemove={handleRemoveWishlist}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleWishlistAddToCart}
          onBack={handleOpenShop}
        />
      );
    }

    return (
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
    );
  };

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
        onMyOrdersClick={handleOpenOrders}
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
        onDeleteNotification={handleDeleteNotification}
        onClearNotifications={handleClearNotifications}
        onNotificationClick={handleNotificationClick}
      />

      {/* ROUTES */}
      <Routes>

        {/* SHOP */}
        <Route
          path="/"
          element={<ShopPage />}
        />

        {/* CHECKOUT */}
        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              onPlaceOrder={handlePlaceOrder}
              onBack={handleOpenShop}
              onViewOrders={handleViewOrders}
            />
          }
        />

        {/* ORDER HISTORY */}
        <Route
          path="/orders"
          element={
            <OrderHistory
              orders={orders}
              onTrackOrder={handleTrackOrder}
              onBack={handleOpenShop}
            />
          }
        />

        {/* ORDER TRACKING */}
        <Route
          path="/orders/:orderId"
          element={
            <OrderTracking
              orders={orders}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          }
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* FORGOT PASSWORD */}
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* USER PROFILE */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          }
        />

        {/* UPDATE PASSWORD */}
        <Route
          path="/change-password"
          element={
            <ProtectedRoute>
              <UpdatePassword />
            </ProtectedRoute>
          }
        />

        {/* UNKNOWN PAGE */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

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

      {/* EXISTING POPUP */}
      <Popup
        orderPopup={orderPopup}
        setOrderPopup={setOrderPopup}
        cartItems={cartItems}
      />

    </div>
  );
};

export default App;
