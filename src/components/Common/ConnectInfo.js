import React from "react";
import PropTypes from 'prop-types'
import * as styles from './ConnectInfo.module.css'
import BorderedButton from "./BorderedButton"

const ConnectInfo = ({title, contactLink, email, phone, social1, socialUrl1, social2, socialUrl2}) => (
  <div>
      <p className={styles.title} >{title}</p>
      {contactLink && (
        <div className={styles.contact}>
          <BorderedButton to="/contact/" name="Contact"/>
        </div>
      )}
      <p className={styles.zed} >{email}</p>
      <p>{phone}</p>

      <div className={styles.socials}>
        {social1 && <a className={styles.upwrk} href={socialUrl1} target={"_blank"} rel={"noreferrer"}>{social1}</a>}
        <a className={styles.lnkdn} href={socialUrl2} target={"_blank"} rel={"noreferrer"} >{social2}</a>
      </div>
  </div>
);

ConnectInfo.propTypes = {
  title: PropTypes.string.isRequired,
  contactLink: PropTypes.bool,
  email: PropTypes.string,
  phone: PropTypes.string,
  socialUrl: PropTypes.string
};

export default ConnectInfo;