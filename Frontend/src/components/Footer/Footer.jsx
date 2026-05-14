import style from "./footer.module.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className={style.Footer} id="Footer">
      <div className={style.FooterContent}>
        <div className={style.FooterContentLeft}>
          <img src={assets.logo} alt="BiteCraft logo" className={style.logo} />
          <p>
            BiteCraft brings fresh flavours, quick delivery, and a smooth food
            ordering experience right to your doorstep.
          </p>
          <div className={style.FooterSocial}>
            <img src={assets.facebook_icon} alt="Facebook" />
            <img src={assets.twitter_icon} alt="Twitter" />
            <img src={assets.linkedin_icon} alt="LinkedIn" />
          </div>
        </div>

        <div className={style.FooterContentMiddle}>
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className={style.FooterContentRight}>
          <h2>Get in Touch</h2>
          <ul>
            <li>+91 9872342309</li>
            <li>support@bitecraft.com</li>
          </ul>
        </div>
      </div>

      <hr />

      <p className={style.FooterCopyrigth}>
        Copyright 2026 © BiteCraft. All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;