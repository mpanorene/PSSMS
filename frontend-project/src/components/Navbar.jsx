import { Link } from "react-router-dom";

function Navbar() {

    return (

        <div className="bg-black text-white p-4 flex gap-5">

            <Link to="/">
                Dashboard
            </Link>

            <Link to="/cars">
                Cars
            </Link>

            <Link to="/slots">
                Parking Slots
            </Link>

            <Link to="/parking-record">
                Parking Record
            </Link>

            <Link to="/payments">
                Payments
            </Link>

            <Link to="/reports">
                Reports
            </Link>

            <Link to="/login">
                Login
            </Link>

        </div>

    );
}

export default Navbar;