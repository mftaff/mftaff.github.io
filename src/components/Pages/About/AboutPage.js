import React from "react";
import * as styles from './AboutPage.module.css'
import CardPage from "../../Common/CardPage";
import CardInfo from "../../Common/CardInfo";
import ConnectInfo from "../../Common/ConnectInfo";

import {FaLinkedin} from "react-icons/fa";

class AboutPage extends React.Component {
    render() {
        return (
            <div className={styles.page}>
                <CardPage title={"About"
                    }>
                    <div className={styles.info}>
                        <CardInfo text={"Hi, I'm Meyer."}
                            paragraphs={[
                                "I'm a geospatial and machine learning developer. I build products that turn UAS imagery and lidar into decisions for land managers.",
                                "At Redcastle Resources, I lead a machine learning tree inventory product for forest nurseries. It modernizes nursery inventory by mapping every tree, achieving 98% detection accuracy.",
                                "I also develop national monitoring tools for the Forest Service and train its staff in UAS mapping and GIS.",
                                "My background spans physics, UAS sensor engineering, and full-stack development. From co-founding a startup to freelancing, I've worked directly with clients and designed products around their users, so I can take a project from first conversation to finished product.",
                                "Outside work, you'll find me climbing or exploring our wonderful world.",
                            ]}
                        />
                        <ConnectInfo
                            title={"Cheers!"}
                            contactLink
                            // social1={"Upwork"}
                            // socialUrl1={"https://www.upwork.com/fl/meyertaffel"}
                            social2={<FaLinkedin />}
                            socialUrl2={"https://www.linkedin.com/in/mftaff/"}
                        />
                    </div>
                </CardPage>
            </div>
        )
    }
}

AboutPage.propTypes = {};

export default AboutPage;