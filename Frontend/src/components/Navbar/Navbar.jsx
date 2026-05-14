import { useContext, useState } from "react";
import style from "./navbar.module.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import PropTypes from "prop-types";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  return (
    <div className={style.Navbar}>
      <Link to="/" className={style.brand}>
        <img src={assets.logo} className={style.logo} alt="BiteCraft logo" />
        
      </Link>

      <ul className={style.navbarMenu}>
        <Link
          to="/"
          className={menu === "home" ? style.active : ""}
          onClick={() => setMenu("home")}
        >
          Home
        </Link>
        <a
          href="#ExploreMenu"
          className={menu === "menu" ? style.active : ""}
          onClick={() => setMenu("menu")}
        >
          Menu
        </a>
        <a
          href="#AppDownload"
          className={menu === "app" ? style.active : ""}
          onClick={() => setMenu("app")}
        >
          Mobile App
        </a>
        <a
          href="#Footer"
          className={menu === "contact" ? style.active : ""}
          onClick={() => setMenu("contact")}
        >
          Contact Us
        </a>
      </ul>

      <div className={style.navbarRight}>
        <img src={assets.search_icon} alt="Search" />
        <div className={style.searchIcon}>
          <Link to="/cart">
            <img src={assets.basket_icon} alt="Cart" />
          </Link>
          <div className={getTotalCartAmount() ? style.dot : ""}></div>
        </div>

        {!token ? (
          <button onClick={() => setShowLogin(true)}>Sign In</button>
        ) : (
          <div className={style.navbarProfile}>
            <img src={assets.profile_icon} alt="Profile" />
            <ul className={style.navProfileDropdown}>
              <li onClick={() => navigate("/myorders")}>
                <img src={assets.bag_icon} alt="Orders" />
                <p>My Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="Logout" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
Navbar.propTypes = {
  setShowLogin: PropTypes.func.isRequired,
};

export default Navbar;