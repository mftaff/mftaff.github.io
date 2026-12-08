import React from 'react';
import * as styles from './CareerPage.module.css';
import CareerShowcase from './CareerShowcase';
import rcrLogo from "../../../images/rcr_logo.webp";
import umdLogo from "../../../images/pursuits/umdLogo241x174.png";
import temp from "../../../images/theroadboomer.png";
import wekkaSite from "../../../images/wekka_site.png";
import bearfaceSite from "../../../images/bearface_site.png";

class CareerPage extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            rcrHovering: false,
            researchHovering: false,
            freelanceHovering: false,
            wekkaHovering: false,
            bearfaceHovering: false,
        }
    }

    hoverRCRHandler = () => {
        this.setState({rcrHovering: !this.state.rcrHovering})
    }

    hoverResearchHandler = () => {
        this.setState({researchHovering: !this.state.researchHovering})
    }

    hoverFreelanceHandler = () => {
        this.setState({freelanceHovering: !this.state.freelanceHovering})
    }

    hoverWekkaHandler = () => {
        this.setState({wekkaHovering: !this.state.wekkaHovering})
    }
    
    hoverBearfaceHandler = () => {
        this.setState({bearfaceHovering: !this.state.bearfaceHovering})
    }

    render() {
        return (
            <div className={styles.career}>
                <div className={styles.grid}>
                    <CareerShowcase
                        title={
                            <div>
                                <span>Geospatial Developer & Analyst</span>
                            </div>
                        }
                        company={"Redcastle Resources Inc."}
                        dates={"Sep 2024 - Present"}
                        image={rcrLogo}
                        shortDesc={
                            "Building ML products and national-scale analysis pipelines for remote sensing data."
                        }
                        roleDesc={
                            <div className={styles.roleDesc}>
                                <ul>
                                    <li>Lead design and development of an ML nursery tree inventory product: counts and maps every tree at 98% accuracy.</li>
                                    <li>Developed 3 national Forest Service monitoring reports in R and Python; code review for all 15.</li>
                                    <li>Delivered 7 on-site UAS and 20 virtual GIS and remote sensing trainings.</li>
                                    <li>2025 FIA Director's Award (G-LiHT program).</li>
                                </ul>
                            </div>
                        }
                        url={"https://www.redcastleresources.com/"}
                        target={"_blank"}
                        hovering={this.state.rcrHovering}
                        hoverOn={this.hoverRCRHandler}
                        hoverOff={this.hoverRCRHandler}
                    />
                    <CareerShowcase
                        title={
                            <div>
                                <span>Research Assistant</span>
                            </div>
                        }
                        company={"Lathrop Labs @ UMD"}
                        dates={"May 2022 - Aug 2024"}
                        image={umdLogo}
                        shortDesc={
                            "Lab member focusing on R&D for UAS-based applied physics/geophysics."
                        }
                        roleDesc={
                            <div className={styles.roleDesc}>
                                <ul>
                                    <li>Development of landing gear and payload integration. CAD (Fusion360, AutoCAD), 3D Printing (CFRP), Machining</li>
                                    <li>Use of magnetic gradiometry & inverse modeling to locate subsurface anomalies. MATLAB</li>
                                    <li>Part 107 pilot; led field teams for buried utility data acquisition.</li>
                                    <li>Presented at SAGEEP 2024.</li>
                                </ul>
                            </div>
                        }
                        url={"https://complex.umd.edu/"}
                        target={"_blank"}
                        hovering={this.state.researchHovering}
                        hoverOn={this.hoverResearchHandler}
                        hoverOff={this.hoverResearchHandler}
                    />
                    <CareerShowcase
                        title={
                            <div>
                                <span>Freelance</span>
                                <span>Web Developer</span>
                            </div>
                        }
                        company={"Freelance | Upwork.com"}
                        dates={"Jul 2019 - Dec 2021"}
                        image={temp}
                        shortDesc={
                            "Freelancer specializing in creating niche solutions for those" +
                            " times when website generators fall short."}
                        roleDesc={
                            <div className={styles.roleDesc}>
                                <ul>
                                    <li>Upwork Top Rated.</li>
                                    <li>TotalDietetics
                                        <br></br>
                                        <i>Diet planner embedded in a Wix site.</i>
                                    </li>
                                    <li>The Road Boomer
                                        <br></br>
                                        <i>Photojournalist's online presence.</i>
                                    </li>
                                    <li>PictureBuild
                                        <br></br>
                                        <i>Landscaping company quote-generating portal.</i>
                                    </li>
                                    <li>Todd Boss Originals
                                        <br></br>
                                        <i>Artist's blog (backend only).</i>
                                    </li>
                                </ul>
                            </div>
                        }
                        // url={"https://www.upwork.com/fl/meyertaffel"}
                        target={"_blank"}
                        hovering={this.state.freelanceHovering}
                        hoverOn={this.hoverFreelanceHandler}
                        hoverOff={this.hoverFreelanceHandler}
                    />
                    <CareerShowcase
                        title={
                        <div>
                            <span>Co-Founder</span>
                            <span>Lead Developer</span>
                        </div>
                        }
                        company={"Wekka.co"}
                        dates={"Dec 2017 - Mar 2019"}
                        image={wekkaSite}
                        shortDesc={
                            "As co-founder I had a hand in all aspects of growing an MVP. Primarily responsible for software dev."
                        }
                        roleDesc={
                            <div className={styles.roleDesc}>
                                <ul>
                                    <li>Reached 1,000 users and 15 companies in 6 months.</li>
                                    <li>Built the candidate-job matching algorithm.</li>
                                    <li>Designed the UX/UI.</li>
                                    <li>Developed business strategy and kept Wekka on target.</li>
                                    <li>Developed all aspects of the stack. <small>(Rails/PostgreSQL/Bootstrap/jQuery)</small></li>
                                </ul>
                            </div>
                        }
                        // url={"https://wekka-staging.herokuapp.com"}
                        target={"_blank"}
                        hovering={this.state.wekkaHovering}
                        hoverOn={this.hoverWekkaHandler}
                        hoverOff={this.hoverWekkaHandler}
                    />
                    <CareerShowcase
                        title={
                            <div>
                                <span>Full Stack Web</span>
                                <span>Developer</span>
                            </div>
                        }
                        company={"BearFace Media"}
                        dates={"Apr 2017 - Nov 2017"}
                        image={bearfaceSite}
                        shortDesc={
                            "Full-stack developer on a small business app suite."
                        }
                        roleDesc={
                            <div className={styles.roleDesc}>
                                <ul>
                                    <li>Worked directly with clients to customize UI.</li>
                                    <li>Developed BearFace's scheduler and quote generator.</li>
                                </ul>
                            </div>
                        }
                        // url={"https://www.bearface.io/"}
                        target={"_blank"}
                        hovering={this.state.bearfaceHovering}
                        hoverOn={this.hoverBearfaceHandler}
                        hoverOff={this.hoverBearfaceHandler}
                    />
                </div>
            </div>
        )
    }
}

CareerPage.propTypes = {};

export default CareerPage;