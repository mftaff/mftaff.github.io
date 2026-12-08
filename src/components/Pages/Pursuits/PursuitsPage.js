import React from 'react';
import * as styles from './PursuitsPage.module.css';
import PursuitShowcase from './PursuitShowcase';
import AfricaPhoto from "../../../images/pursuits/kidsWaving.png";
import climbingPhoto from "../../../images/pursuits/IC_waikiki_2026.png";
import pilotPhoto from "../../../images/pursuits/dronePilot.png";
import octagearPhoto from "../../../images/pursuits/AltaXLanded.png";
import treePhoto from "../../../images/pursuits/tree_seedlings.png";
import rcrPhoto from "../../../images/pursuits/rcrLogo241x174.png";
import codePhoto from "../../../images/pursuits/coding241x174.png";
import wekkaPhoto from "../../../images/pursuits/wekka241x174.png";
import iufroPhoto from "../../../images/pursuits/iufroLogo241x174.png";

class PursuitsPage extends React.Component {
    render() {
        typeof window !== "undefined" && typeof window.gtag !== "undefined" && window.gtag("event", "page_view", {'page_location': '/pursuits/'})
        return (
            <div className={styles.page}>
                <div className={styles.grid}>
                    <PursuitShowcase
                        title={"Nursery Tree Inventory"}
                        image={treePhoto}
                        shortDesc={"Designed and built a machine learning product that counts and maps every nursery tree in GIS at 98% accuracy."}
                    />
                    <PursuitShowcase
                        title={"Forest Service Tools"}
                        image={codePhoto}
                        shortDesc={"Developed national monitoring reports and a hazard tree assessment tool."}
                        tools={"R, Python, ArcGIS Pro, ArcPy, AGOL"}
                    />
                    <PursuitShowcase
                        title={"GIS & UAS Training"}
                        image={rcrPhoto}
                        shortDesc={"Delivered 7 on-site UAS trainings and 20 virtual GIS and remote sensing sessions for Forest Service staff."}
                    />
                    <PursuitShowcase
                        title={"Product & Client Work"}
                        image={wekkaPhoto}
                        shortDesc={"Led UX/UI design and client relationships as a startup co-founder and freelance developer."}
                        tools={"LEAN, UX/UI, Full Stack Web Development"}
                    />
                    <PursuitShowcase
                        title={"UAS Remote Sensing"}
                        image={pilotPhoto}
                        shortDesc={"Acquired and processed lidar and photogrammetry for change detection as an FAA-licensed pilot."}
                        tools={"Pix4D, Metashape, Python, GDAL"}
                    />
                    <PursuitShowcase
                        title={"UAS Sensor Integration"}
                        image={octagearPhoto}
                        shortDesc={"Designed and manufactured landing gear and a payload integration package."}
                        tools={"CAD, 3D Printing (CFRP), Machining"}
                    />
                    <PursuitShowcase
                        title={"Conference Talks"}
                        image={iufroPhoto}
                        shortDesc={"Presented work on machine learning tree inventory and UAS geophysics."}
                        tools={"IUFRO 2026, SAGEEP 2024"}
                    />
                    <PursuitShowcase
                        title={"ACTS International"}
                        image={AfricaPhoto}
                        shortDesc={"Provided education for 10 Ugandan children and built a first schoolhouse."}
                    />
                    <PursuitShowcase
                        title={"Climbing"}
                        image={climbingPhoto}
                        shortDesc={"Top Crags:"}
                        tools={"Indian Creek, Seneca Rocks"}
                    />
                </div>
            </div>
        )
    }
}

PursuitsPage.propTypes = {};

export default PursuitsPage;
