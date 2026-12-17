import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
function SimpleLayout(){
    return(
        <div className="simple">
            <Navbar />
                <Outlet />
        </div>
    )
}
export default SimpleLayout;