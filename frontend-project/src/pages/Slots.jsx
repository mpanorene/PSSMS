import axios from "axios";
import { useEffect, useState } from "react";

function Slots() {

    const [slotNumber, setSlotNumber] = useState("");
    const [slotStatus, setSlotStatus] = useState("");

    const [slots, setSlots] = useState([]);

    const getSlots = () => {

        axios.get("http://localhost:5000/slot")

        .then((res) => {
            setSlots(res.data);
        })

        .catch((err) => {
            console.log(err);
        });

    };

    useEffect(() => {
        getSlots();
    }, []);

    const saveSlot = () => {

        axios.post("http://localhost:5000/slot", {
            slotNumber,
            slotStatus
        })

        .then((res) => {

            alert(res.data.message);

            getSlots();

            setSlotNumber("");
            setSlotStatus("");

        })

        .catch((err) => {
            console.log(err);
        });

    };

    return (

        <div className="p-5">

            <h1 className="text-3xl font-bold mb-5">
                Parking Slots
            </h1>

            <div className="mb-5">

                <input
                    type="text"
                    placeholder="Slot Number"
                    value={slotNumber}
                    onChange={(e) => setSlotNumber(e.target.value)}
                    className="border p-2 mr-3"
                />

                <input
                    type="text"
                    placeholder="Slot Status"
                    value={slotStatus}
                    onChange={(e) => setSlotStatus(e.target.value)}
                    className="border p-2 mr-3"
                />

                <button
                    onClick={saveSlot}
                    className="bg-black text-white p-2 rounded"
                >
                    Save
                </button>

            </div>

            <table className="w-full border">

                <thead className="bg-black text-white">

                    <tr>
                        <th className="border p-2">
                            ID
                        </th>

                        <th className="border p-2">
                            Slot Number
                        </th>

                        <th className="border p-2">
                            Status
                        </th>
                    </tr>

                </thead>

                <tbody>

                    {
                        slots.map((slot) => (

                            <tr key={slot.id}>

                                <td className="border p-2">
                                    {slot.id}
                                </td>

                                <td className="border p-2">
                                    {slot.slotNumber}
                                </td>

                                <td className="border p-2">
                                    {slot.slotStatus}
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    );
}

export default Slots;