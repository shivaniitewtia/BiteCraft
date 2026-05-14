import { useContext } from "react";
import style from "./fooditem.module.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import PropTypes from "prop-types";

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItem, addToCart, removeFromCart, URl } = useContext(StoreContext);

  return (
    <div className={style.FoodItem}>
      <div className={style.FoodItemImageContainer}>
        <img
          className={style.FoodItemImage}
          src={URl + "/images/" + image}
          alt={name}
        />
        {!cartItem[id] ? (
          <img
            className={style.add}
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="Add item"
          />
        ) : (
          <div className={style.FoodItemCount}>
            <img
              src={assets.remove_icon_red}
              onClick={() => removeFromCart(id)}
              alt="Remove item"
            />
            <p>{cartItem[id]}</p>
            <img
              src={assets.add_icon_green}
              onClick={() => addToCart(id)}
              alt="Add item"
            />
          </div>
        )}
      </div>

      <div className={style.FoodItemInfo}>
        <div className={style.FoodItemName}>
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating" />
        </div>
        <p className={style.FoodItemDescription}>{description}</p>
        <p className={style.FoodItemPrice}>₹{price}</p>
      </div>
    </div>
  );
};
FoodItem.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  name: PropTypes.string.isRequired,
  price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
};

export default FoodItem;