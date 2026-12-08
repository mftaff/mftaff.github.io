import React from "react";
import * as styles from './ContactPage.module.css'
import CardPage from "../../Common/CardPage";
import ConnectInfo from "../../Common/ConnectInfo";

import {FaLinkedin} from "react-icons/fa";

class ContactPage extends React.Component {
    render() {
        return (
            <div className={styles.page}>
                <CardPage title={"Let's Connect"}>
                    <form className={styles.form} action="https://formspree.io/f/xjyrbygl" method="POST">
                        <label>
                            Name
                            <input type="text" name="name" required />
                        </label>
                        <label>
                            Your email
                            <input type="email" name="email" required />
                        </label>
                        <label>
                            Message
                            <textarea name="message" rows={6} required />
                        </label>
                        <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
                        <input type="hidden" name="_subject" value="meyertaffel.com contact form" />
                        <button type="submit">Send</button>
                    </form>
                    <div className={styles.info}>
                        <ConnectInfo
                            // social1={"Upwork"}
                            // socialUrl1={"https://www.upwork.com/fl/meyertaffel"}
                            social2={<FaLinkedin />}
                            socialUrl2={"https://www.linkedin.com/in/mftaff/"}/>
                    </div>
                </CardPage>
            </div>
        )
    }
}

ContactPage.propTypes = {};

export default ContactPage;