import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Cars from "./pages/Cars";
import Slots from "./pages/Slots";
import ParkingRecord from "./pages/ParkingRecord";
import Reports from "./pages/Reports";
import Login from "./pages/Login";

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Dashboard />}
                />

                <Route
                    path="/cars"
                    element={<Cars />}
                />

                <Route
                    path="/slots"
                    element={<Slots />}
                />

                <Route
                    path="/parking-record"
                    element={<ParkingRecord />}
                />

                <Route
                    path="/reports"
                    element={<Reports />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;