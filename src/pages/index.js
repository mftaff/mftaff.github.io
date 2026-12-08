import React from 'react';
import IntroPage from '../components/Pages/IntroPage';
import Layout from '../components/layout';

const index = () => (
    <Layout>
        <IntroPage/>
    </Layout>
);
export default index

export const Head = () => (
  <>
    <title>Meyer Taffel</title>
    <meta name="description" content="Geospatial & ML developer: UAS remote sensing, lidar, GIS, and machine learning products." />
  </>
)
