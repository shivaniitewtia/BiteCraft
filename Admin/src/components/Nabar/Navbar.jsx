import "./Navbar.css";
import { assets } from "../../assets/assets";

const Navbar = () => {
  return (
    <div className="Navbar">
      <img className="logo" src={assets.logo} alt="BiteCraft logo" />
    </div>
  );
};

export default Navbar;