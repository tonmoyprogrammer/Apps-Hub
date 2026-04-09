
import { NavLink } from "react-router"
import errorImg from"../../../Mission-Restart-A3/assets/error-404.png"

export default function RoutesError()
{
    return(
        <div className="mt-10 text-center space-y-5">
                <img src={errorImg} alt="" className="w-6/12 h-[70%] mx-auto" />
                <NavLink to="/" className="btn">Home</NavLink>
          
        </div>
    )
}
