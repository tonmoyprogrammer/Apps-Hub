import React from 'react';
import { PiDownloadSimpleBold } from 'react-icons/pi';
import { useLoaderData, useParams } from 'react-router';
import downloadIMg from "../../../Mission-Restart-A3/assets/icon-downloads.png"
import starImg from "../../../Mission-Restart-A3/assets/icon-ratings.png"
import likeImg from "../../../Mission-Restart-A3/assets/icon-ratings.png"
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const AppDetails = () => {
    const { id } = useParams();
    const getRealId = parseInt(id)
    const getAllData = useLoaderData();
    const getData = getAllData.find(data => data.id === getRealId)
    // console.log(getData)
    const { title, companyName, image, downloads, ratingAvg, reviews, size, ratings, description } = getData;
    const chartData = (ratings || [])
        .map((r) => {
            const star = parseInt(r.name, 10) || 0;
            return { star, name: r.name, count: r.count };
        })
        .sort((a, b) => b.star - a.star);

   

    return (
        <div className='bg-gray-100 p-10 space-y-10'>
            <div className='flex gap-10 '>
                <div className="bg-white shadow-sm p-5 rounded-md">
                    <img src={image} alt="" className='w-[250px] h-[200px]
                    rounded-md' />
                </div>
                <div className="space-y-8">
                    <div className="">
                        <h4 className='text-2xl font-semibold'>{title} : {companyName}</h4>
                        <p className="text-gray-500">Developed by : <span
                            className='font-semibold text-violet-400'>{companyName}</span></p>
                    </div>
                    <div className="border-1 border-gray-300"></div>
                    <div className="flex gap-15">
                        <div className="space-y-3">
                            <img src={downloadIMg} alt="" />
                            <p className="text-gray-600">Downloads</p>
                            <h4 className="text-3xl font-bold">{downloads}</h4>
                        </div>
                        <div className="space-y-3">
                            <img src={starImg} alt="" />
                            <p className="text-gray-600">Average Ratings</p>
                            <h4 className="text-3xl font-bold">{ratingAvg}</h4>
                        </div>
                        <div className="space-y-3">
                            <img src={likeImg} alt="" />
                            <p className="text-gray-600">Total Reviews</p>
                            <h4 className="text-3xl font-bold">{reviews}</h4>
                        </div>
                    </div>

                    <button className="text-white py-3 px-5 bg-green-400 rounded-2xl">
                        Install now ({size} MB)
                    </button>
                </div>
            </div>
            <div className="border-1 border-gray-300"></div>
            <div className="">
                <p className="font-bold">Ratings</p>
                <div className="">
                    <BarChart
                        layout="vertical"
                        width={700}
                        height={300}
                        data={chartData}
                        margin={{ left: 20 }}>

                        <XAxis type="number"  />
                        <YAxis
                            dataKey="name"
                            type="category"
                            axisLine={false}
                            tickLine={false}
                        />
                        <Bar
                            dataKey="count"
                            fill="#FF8811"
                            radius={[0, 10, 10, 0]}
                            barSize={25}
                        />
                    </BarChart>
                </div>
            </div>
            <div className="space-y-5">
                <p className="font-bold text-gray-700">Description</p>
                <p className="text-gray-400">{description}</p>
            </div>

        </div>
    );
};

export default AppDetails;