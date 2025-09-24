import { Outlet } from "react-router-dom";
import Navbar from "../Component/Navbar/Navbar";

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
              <div className="my-10">
                 <Outlet></Outlet>
              </div>
        </div>
    );
};

export default Root;