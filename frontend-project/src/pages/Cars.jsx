import axios from "axios";
import { useEffect, useState } from "react";

function Cars() {

    const [plateNumber, setPlateNumber] = useState("");
    const [driverName, setDriverName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const [cars, setCars] = useState([]);

    const getCars = () => {

        axios.get("http://localhost:5000/car")

        .then((res) => {
            setCars(res.data);
        })

        .catch((err) => {
            console.log(err);
        });

    };

    useEffect(() => {
        getCars();
    }, []);

    const saveCar = () => {

        axios.post("http://localhost:5000/car", {
            plateNumber,
            driverName,
            phoneNumber
        })

        .then((res) => {

            alert(res.data.message);

            getCars();

            setPlateNumber("");
            setDriverName("");
            setPhoneNumber("");

        })

        .catch((err) => {
            console.log(err);
        });

    };

    return (

        <div className="p-5">

            <h1 className="text-3xl font-bold mb-5">
                Cars
            </h1>

            <div className="mb-5 flex gap-3">

                <input
                    type="text"
                    placeholder="Plate Number"
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value)}
                    className="border p-2"
                />

                <input
                    type="text"
                    placeholder="Driver Name"
                    value={driverName}
                    onChange={(e) => setDriverName(e.target.value)}
                    className="border p-2"
                />

                <input
                    type="text"
                    placeholder="Phone Number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="border p-2"
                />

                <button
                    onClick={saveCar}
                    className="bg-black text-white p-2 rounded"
                >
                    Save
                </button>

            </div>

            <table className="w-full border">

                <thead className="bg-black text-white">

                    <tr>

                        <th className="border p-2">
                            Plate Number
                        </th>

                        <th className="border p-2">
                            Driver Name
                        </th>

                        <th className="border p-2">
                            Phone Number
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        cars.map((car) => (

                            <tr key={car.id}>

                                <td className="border p-2">
                                    {car.plateNumber}
                                </td>

                                <td className="border p-2">
                                    {car.driverName}
                                </td>

                                <td className="border p-2">
                                    {car.phoneNumber}
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    );
}

export default Cars;