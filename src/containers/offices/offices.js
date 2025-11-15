import React from "react";
import email from "../../assets/email.svg";
import facebook from "../../assets/facebook.svg";
import instagram from "../../assets/instagram.svg";
import linkedIn from "../../assets/linkedIn.svg";
import location from "../../assets/location.svg";
import phone from "../../assets/phone.svg";
import twitter from "../../assets/twitter.svg";
import styles from "./offices.module.css";

export default () => (
  <div className={styles.mainContainer}>
    <div className={styles.offices}>
      <LondonOffice />
      <MadridOffice />
      <div></div>
    </div>
    <SocialLinks />
  </div>
);

const LondonOffice = () =>
  <div>
    <h3>London Office</h3>
    <div className={styles.threeLabels}>
      <div className={styles.label}>
        <img src={location}></img>
        <span className={styles.description}>
          <p>Unit 8, 58 Marsh Wall</p>
          <br />
          <p>Canary Wharf, London</p>
          <br />
          <p>E14 9TP</p>
        </span>
      </div>
      <div className={styles.label}>
        <img src={phone}></img>
        <span className={styles.description}>
          <p>+ 020 3475 6828</p>
          <br />
          <p>+ 44 7932 338646</p>
        </span>
      </div>
      <div className={styles.label}>
        <img src={email}></img>
        <span className={styles.description}>
          <p>info@agdesignconstruction.com</p>
        </span>
      </div>
    </div>
  </div>

const MadridOffice = () =>
  <div >
    <h3>Madrid Office</h3>
    <div className={styles.threeLabels}>
      <div className={styles.label}>
        <img src={location}></img>
        <span className={styles.description}>
          <p>Plaza de la Ciudad de Salta</p>
          <br />
          <p>4, 5J, 28043</p>
          <br />
          <p>Madrid, Spain</p>
        </span>
      </div>
      <div className={styles.label}>
        <img src={phone}></img>
        <span className={styles.description}>
          <p>+ 34 9139 28394</p>
          <br />
          <p>+ 44 7932 338646</p>
        </span>
      </div>
      <div className={styles.label}>
        <img src={email}></img>
        <span className={styles.description}>
          <p>info@agdesignconstruction.com</p>
        </span>
      </div>
    </div>
  </div>

const SocialLinks = () =>
  <div className={styles.socialLinks}>
    <div className={styles.links}>
      <img src={facebook}></img>
      <img src={twitter}></img>
      <img src={linkedIn}></img>
      <img src={instagram}></img>
    </div>
  </div>