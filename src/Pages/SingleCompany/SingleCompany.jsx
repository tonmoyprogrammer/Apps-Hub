import React from 'react';
import { Link } from 'react-router';
import { FaRegStar } from 'react-icons/fa';
import { PiDownloadSimpleBold } from "react-icons/pi";
const SingleCompany = ({singleData}) => {
    // console.log(singleData);
    const {id,title,companyName,image,downloads,ratingAvg} = singleData;
    return (
        <Link to={`/details/${id}`}>
        <div className='p-5 bg-white shadow-md rounded-2xl space-y-5 border-1 border-gray-100'>
            <div className="p-5 bg-gray-50 rounded-3xl">
                  <img src={image}  className="w-[100px] h-[100px] mx-auto" alt="" />
            </div>
            <div className="font-bold text-center">
                <p className="">{title} : {companyName}</p>
            </div>
            <div className='flex justify-between'>
                <div className="flex items-center gap-2
                 bg-gray-100 py-2 px-5 w-[145px] rounded-2xl">
                  <span className="text-[#00D390]"><PiDownloadSimpleBold /></span>
                    <p className="text-[#00D390]">{downloads}</p>
                </div>
                <div className="flex items-center gap-2
                 bg-[#FFF0E1] py-2 px-5 w-[90px] rounded-2xl">
                  <span className="text-[#FF8811]"><FaRegStar/></span>
                    <p className="text-[#FF8811]">{ratingAvg}</p>
                </div>
            </div>
        </div>
        </Link>
    );
};

export default SingleCompany;