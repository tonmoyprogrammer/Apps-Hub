import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../../Root/Root/Root';
import Home from '../Home/Home';
import Apps from '../Apps/Apps';
import Installation from '../Installation/Installation';
import AllCompany from '../AllAppsCompany/AllAppsCompany';
import RoutesError from './RoutesError';
import AppDetails from '../AppDetails/AppDetails';


export const router = createBrowserRouter([
    {
        path:'/',
        element: <Root/>,
        errorElement:<RoutesError/>,
      children:[
        {
            index:true, 
            path:"/",
            loader : ()=>fetch("allApps.json"),
            element: <Home/>
        },
        {
            path:"/apps",
            loader: ()=> fetch("allApps.json"),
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
            loader:()=>fetch("allApps.json"),
            element: <AppDetails/>
        }
      ]
    }
])

