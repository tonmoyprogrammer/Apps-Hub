
import { NavLink } from 'react-router';
import SingleCompany from '../SingleApps/SingleApps';
import { useState } from 'react';


const AllCompany = ({ data }) => {
    const [showAll,setShowAll] = useState(false);
    const visibleData = showAll ? data : data.slice(0,8) 
    return (
        <div className='bg-gray-100 py-20 text-center'>
            <div className="my-5 space-y-3">
                <h3 className='font-bold text-3xl'>Trending Apps</h3>
                <p className="text-gray-500">Explore All Trending Apps on the Market developed by us</p>
            </div>

            <div className=" w-11/12 mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 ">
                {
                    visibleData.map(singledata =><SingleCompany
                        key={singledata.id}
                        singleData={singledata}></SingleCompany>)
                }
            </div>
                
                <NavLink to="/apps" >
                    <div onClick={()=>setShowAll(true)} className="mt-10 py-4 px-3 w-[150px] mx-auto  bg-gradient-to-r 
                    from-[#7B42F6] to-[#B066FE] rounded-md text-center text-white text-semibold">
                Show All</div>
                </NavLink>
        </div>
    );
};

export default AllCompany;