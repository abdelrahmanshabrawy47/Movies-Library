import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
function MastLayout(){
    return(
        <div className="container-fluid">
            <Navbar />
                <Outlet />
            <Footer />
        </div>
    )
}
export default MastLayout;
