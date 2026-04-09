import React from 'react';
import Header from '../../Components/NabBar/Header';
import Root from '../../Root/Root/Root';
import Banner from '../../Components/Banner/Banner';
import AllCompany from '../AllAppsCompany/AllAppsCompany';
import { useLoaderData } from 'react-router';


const Home = () => {
    const getAllLoaderData = useLoaderData();
 
    return (
        <div>
                <Banner></Banner>
                <AllCompany data={getAllLoaderData}></AllCompany>
        </div>
    );
};

export default Home;