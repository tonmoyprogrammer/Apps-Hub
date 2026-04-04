
import SingleCompany from '../SingleCompany/SingleCompany';


const AllCompany = ({ data }) => {
    return (
        <div className='bg-gray-100 py-20 text-center'>
            <div className="my-5 space-y-3">
                <h3 className='font-bold text-3xl'>Trending Apps</h3>
                <p className="text-gray-500">Explore All Trending Apps on the Market developed by us</p>
            </div>

            <div className=" w-11/12 mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 ">
                {
                    data.map(singledata =><SingleCompany
                        key={singledata.id}
                        singleData={singledata}></SingleCompany>)
                }
            </div>

        </div>
    );
};

export default AllCompany;