import style from "./header.module.css";

const Header = () => {
  return (
    <div className={style.header}>
      <div className={style.headercontents}>
        <h2>Order your favourite food here</h2>
        <p>
          Choose from a diverse menu featuring a wide variety of freshly
          prepared dishes, delivered quickly and conveniently to your doorstep.
        </p>
        <a href="#ExploreMenu">
          <button>View Menu</button>
        </a>
      </div>
    </div>
  );
};

export default Header;