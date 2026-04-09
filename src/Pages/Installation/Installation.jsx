import React, { useEffect, useState } from 'react';

import { getCartFromLocalStorage, removeCartFromLocalStorage } from '../../Components/Utilization/Utilizaton';
import InstalledApps from '../InstalledApp/InstalledApps';

const Installation = () => {
    const getAllItem = getCartFromLocalStorage();
    const [apps, setApps] = useState([])
    useEffect(() => {
        fetch("allApps.json")
            .then(res => res.json())
            .then(data => setApps(data))
    }, [])
    const filterData = apps.filter((app) => {
        return getAllItem.includes(app.id)
    })

    const removeApps = id =>
    {
        
        removeCartFromLocalStorage(id)
        const allCart = apps.filter(app=> app.id !== id)
        setApps(allCart)
    
    }


    return (
        <div className='bg-gray-100 py-15 text-center'>

            <div className="space-y-2 w-12/11 mx-auto">
                <h3 className='text-4xl font-semibold'>
                    Your Installed apps</h3>
                <p className="text-gray-400">Explore All
                    Trending Apps on the Market developed by us</p>

            </div>

            <div className="my-10 w-11/12 mx-auto flex justify-between items-center">
                <p className="text-3xl font-bold">1 apps found</p>
                <button className='btn'>Sort By</button>
            </div>

            <div className="w-11/12 mx-auto">
                {
                    filterData.map(app => <InstalledApps key={app.id}
                        app={app}
                        removeApps={removeApps}
                        ></InstalledApps>)
                }
            </div>
        </div>









    );
};

export default Installation;