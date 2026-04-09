import React from 'react';
import iconDownloads from "../../../Mission-Restart-A3/assets/icon-downloads.png"
import ratingImg from "../../../Mission-Restart-A3/assets/icon-ratings.png"
const InstalledApps = ({app,removeApps}) => {
    const {image,title,reviews,size,id} = app;
    return (
        <div className=' mt-5 p-4  bg-white shadow-lg rounded-3xl
         flex justify-between items-center'>
           <div className="flex items-center gap-5">
            <img src={image} className='w-[100px] h-[100px]' alt="" />
            <div className="text-left space-y-3">
                <p className='font-semibold text-gray-800 text-3xl'>{title}</p>
                <div className="flex gap-10">
                    <div className="flex gap-2 items-center text-[#00D390]">
                        <img src={iconDownloads} alt="" className="" />
                        <p className="font-semibold text-3xl">{reviews}</p>
                    </div>
                    <div className="flex gap-2 items-center">
                        <img src={ratingImg} alt="" className="" />
                        <p className="text-gray-500 text-3xl">{size} MB</p>
                    </div>

                </div>
            </div>
           </div>
           <button  onClick={()=>removeApps(id)} className='btn bg-[#00D390] text-white'>
            Uninstall
           </button>
            
        </div>
    );
};

export default InstalledApps;