import style from "./explore.module.css";
import { menu_list } from "../../assets/assets";
import PropTypes from "prop-types";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className={style.exploremenu} id="ExploreMenu">
      <h1>Explore Our Menu</h1>
      <p className={style.exploremenutext}>
        Browse a wide selection of freshly prepared dishes crafted for every
        taste and craving.
      </p>

      <div className={style.exploremenulist}>
        {menu_list.map((item, index) => {
          return (
            <div
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
              key={index}
              className={style.exploremenulistitem}
            >
              <img
                className={category === item.menu_name ? style.active : ""}
                src={item.menu_image}
                alt={item.menu_name}
              />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
};

ExploreMenu.propTypes = {
  category: PropTypes.string.isRequired,
  setCategory: PropTypes.func.isRequired,
};

export default ExploreMenu;