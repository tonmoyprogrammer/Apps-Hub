import React from 'react';
import Header from '../../Components/NabBar/Header';
import { Outlet } from 'react-router';
import Footer from '../../Components/Footer/Footer';
import Home from '../../Pages/Home/Home';

const Root = () => {
    return (
        <div className='max-w-11/12 mx-auto'>
            
            <Header></Header>
            <Outlet>
                <Home></Home>
            </Outlet>
            <Footer></Footer>
            
        </div>
    );
};

export default Root;