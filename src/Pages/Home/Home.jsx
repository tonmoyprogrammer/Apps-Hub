import React from 'react';
import Header from '../../Components/NabBar/Header';
import Root from '../../Root/Root/Root';
import Banner from '../../Components/Banner/Banner';
import AllCompany from '../Company/AllCompany';
import { useLoaderData } from 'react-router';


const Home = () => {
    const getAllLoaderData = useLoaderData();
    console.log(getAllLoaderData)
 
    return (
        <div>
                <Banner></Banner>
                <AllCompany data={getAllLoaderData}></AllCompany>
        </div>
    );
};

export default Home;