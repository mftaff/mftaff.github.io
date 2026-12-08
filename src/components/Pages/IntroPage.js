import React from "react";
import * as style from './IntroPage.module.css';
import BorderedButton from '../Common/BorderedButton';
import SVGText from '../Common/SVGText'
import MainLogo from "../Common/MainLogo";

const IntroPage = () => (
    <div className={style.layout}>

        <MainLogo size={250}/>

        <SVGText text="Meyer Taffel"/>

        <h2 className={style.tagline}>
            <span>Geospatial Developer & Analyst</span>
        </h2>
        
        <div className={style.buttons}>
            <BorderedButton
                to="/pursuits/"
                name="Highlights"
            />
        </div>
    </div>
);

export default IntroPage;