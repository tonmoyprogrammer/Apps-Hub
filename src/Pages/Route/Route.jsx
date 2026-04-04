import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../../Root/Root/Root';
import Home from '../Home/Home';
import Apps from '../Apps/Apps';
import Installation from '../Installation/Installation';
import AllCompany from '../Company/AllCompany';
import AppDetails from '../AppDetails/AppDetails';

export const router = createBrowserRouter([
    {
        path:'/',
        element: <Root/>,
      children:[
        {
            index:true, 
            path:"/",
            loader : ()=>fetch("company.json"),
            element: <Home/>
        },
        {
            path:"/apps",
            Component: Apps
        },
        {
            path:"/installation",
            Component: Installation
        },
        {
            path:"/company",
            element: <AllCompany/>
        },
        {
            path:"/details/:id",
            loader:()=>fetch("company.json"),
            Component: AppDetails
        }
      ]
    }
])

