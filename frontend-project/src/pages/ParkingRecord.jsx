import axios from "axios";
import { useEffect, useState } from "react";

function ParkingRecord() {

    const [cars, setCars] = useState([]);
    const [slots, setSlots] = useState([]);

    const [carId, setCarId] = useState("");
    const [slotId, setSlotId] = useState("");

    const [entryTime, setEntryTime] = useState("");
    const [exitTime, setExitTime] = useState("");

    useEffect(() => {

        axios.get("http://localhost:5000/car")

        .then((res) => {
            setCars(res.data);
        })

        .catch((err) => {
            console.log(err);
        });

        axios.get("http://localhost:5000/slot")

        .then((res) => {
            setSlots(res.data);
        })

        .catch((err) => {
            console.log(err);
        });

    }, []);

    const saveParking = () => {

        axios.post(
            "http://localhost:5000/parking-record",
            {
                carId,
                slotId,
                entryTime,
                exitTime
            }
        )

        .then((res) => {

            alert(
                "Duration: " +
                res.data.duration +
                " Hours | Amount: " +
                res.data.amount
            );

        })

        .catch((err) => {
            console.log(err);
        });

    };

    return (

        <div className="p-5">

            <h1 className="text-3xl font-bold mb-5">
                Parking Record
            </h1>

            <div className="grid grid-cols-2 gap-5">

                <select
                    onChange={(e) => setCarId(e.target.value)}
                    className="border p-2"
                >

                    <option>
                        Select Car
                    </option>

                    {
                        cars.map((car) => (

                            <option
                                value={car.id}
                                key={car.id}
                            >
                                {car.plateNumber}
                            </option>

                        ))
                    }

                </select>

                <select
                    onChange={(e) => setSlotId(e.target.value)}
                    className="border p-2"
                >

                    <option>
                        Select Slot
                    </option>

                    {
                        slots.map((slot) => (

                            <option
                                value={slot.id}
                                key={slot.id}
                            >
                                {slot.slotNumber}
                            </option>

                        ))
                    }

                </select>

                <input
                    type="datetime-local"
                    onChange={(e) =>
                        setEntryTime(e.target.value)
                    }
                    className="border p-2"
                />

                <input
                    type="datetime-local"
                    onChange={(e) =>
                        setExitTime(e.target.value)
                    }
                    className="border p-2"
                />

            </div>

            <button
                onClick={saveParking}
                className="bg-black text-white p-3 rounded mt-5"
            >
                Save Parking
            </button>

        </div>

    );
}

export default ParkingRecord;