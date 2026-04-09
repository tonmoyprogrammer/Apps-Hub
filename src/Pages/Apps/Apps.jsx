import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import SingleApps from '../SingleApps/SingleApps';

const Apps = () => {
    const data = useLoaderData();
    const [searchApp,setSearchApp] = useState("")

    const handleSubmitSearchValue = e =>
    {
        e.preventDefault();
       const value = e.target.value;
       setSearchApp(value)
   
    }

    const filteredData = data.filter(data=>data.title.toLowerCase().includes(searchApp.toLocaleLowerCase()))
    return (
        <div className='bg-gray-100 py-15'>
            <div className=" w-11/12 mx-auto text-center space-y-4">
                <h2 className='font-bold text-3xl'>Our All Applications</h2>
                <p className="text-gray-400">Explore All Apps on the Market developed by us. We code for Millions</p>
                <div className="flex justify-between items center">
                    <p className="font-bold"><span>{data.length}</span> Apps found</p>
                    <label className="input">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" name="app" required placeholder="Search app" 
                        onChange={handleSubmitSearchValue} />
                    </label>
                </div>

 <div className="mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 ">
    {
        // চেক করছি ফিল্টার করা অ্যারেতে কোনো ডাটা আছে কি না
        filteredData.length > 0 ? (
            filteredData.map(item => (
                <SingleApps 
                    key={item.id} 
                    singleData={item} 
                />
            ))
        ) : (
          
            <div className="col-span-full py-20 text-center">
                <h3 className="text-3xl font-bold text-gray-400">Oops! No Apps Found</h3>
                <p className="text-gray-500">Try searching with a different keyword.</p>
            </div>
        )
    }
</div>
            </div>

        </div>
    );
};

export default Apps;