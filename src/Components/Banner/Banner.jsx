import React from 'react';
import heroImg from"../../../Mission-Restart-A3/assets/hero.png"
const Banner = () => {
    return (
        <div className='bg-gray-100 pt-15'>
            <div className="space-y-5">
                <div className="text-center space-y-3">
                    <h1 className='font-bold text-4xl '>We Build<br/><span className='text-violet-500'>
                        Productive</span> Apps</h1>
                    <p className="text-gray-400">
                        At HERO.IO we craft innovative apps designed to make everyday life simpler,
                         smarter, and more exciting.<br/>
                        Our goal is to turn your ideas into digital experiences that truly make an impact.
                    </p>
                </div>
                <div className="flex gap-5 w-[250px] mx-auto " >
                    <button className=" btn flex items-center gap-1"
                    onClick={()=>window.open("https://play.google.com/store/games?hl=en")}>
                        <img src="https://i.ibb.co.com/MyyJKSbr/vs-code.png" alt=""
                        className='w-[20px] h-[20px] rounded-md' />
                        <p className="font-semibold">Google play</p>
                    </button>
                    <button className=" btn flex items-center gap-1"
                    onClick={()=>window.open("https://www.apple.com/app-store/")}>
                        <img src="https://i.ibb.co.com/PZxgm0Jh/vs-code.png" alt=""
                        className='w-[20px] h-[20px] rounded-md' />
                        <p className="font-semibold">App Store</p>
                    </button>
                </div>
                <div className=" w-[300px] md:w-[600px] mx-auto">
                    <img src={heroImg} alt="" />
                </div>
            </div>
            <section>
                <article className='bg-gradient-to-r  from-[#7B42F6] to-[#B066FE]
                py-20'>
                    <div className=" text-white">
                        <h2 className="text-center text-4xl font-bold
                        ">Trusted By Millions,Built For You</h2>
                        <div className=" mt-10 w-8/12 mx-auto grid
                          grid-cols-1 gap-0 md:gap-10 md:grid-cols-3 space-y-10 md:space-y-0">
                            <div className="space-y-3 text-center md:text-none">
                                <p className="">Total Downloads</p>
                                <h1 className='text-5xl font-bold'>29.6M</h1>
                                <p className="">21% more than last month</p>
                            </div>
                            <div className="space-y-3 text-center md:text-none">
                                <p className="">Total Reviews</p>
                                <h1 className='text-5xl font-bold'>906K</h1>
                                <p className="">46% more than last month</p>
                            </div>
                            <div className="space-y-3 text-center md:text-none">
                                <p className="">Active Apps</p>
                                <h1 className='text-5xl font-bold'>132+</h1>
                                <p className="">31 more will Launch</p>
                            </div>
                        </div>
                    </div>
                </article>

            </section>
        </div>
        
    );
};

export default Banner;