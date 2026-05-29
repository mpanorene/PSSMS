import axios from "axios";
import { useEffect, useState } from "react";

function Reports() {

    const [reports, setReports] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:5000/report")

        .then((res) => {
            setReports(res.data);
        })

        .catch((err) => {
            console.log(err);
        });

    }, []);

    return (

        <div className="p-5">

            <h1 className="text-3xl font-bold mb-5">
                Reports
            </h1>

            <table className="w-full border">

                <thead className="bg-black text-white">

                    <tr>

                        <th className="border p-2">
                            Plate Number
                        </th>

                        <th className="border p-2">
                            Driver
                        </th>

                        <th className="border p-2">
                            Entry Time
                        </th>

                        <th className="border p-2">
                            Exit Time
                        </th>

                        <th className="border p-2">
                            Duration
                        </th>

                        <th className="border p-2">
                            Amount
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        reports.map((report) => (

                            <tr key={report.id}>

                                <td className="border p-2">
                                    {report.plateNumber}
                                </td>

                                <td className="border p-2">
                                    {report.driverName}
                                </td>

                                <td className="border p-2">
                                    {report.entryTime}
                                </td>

                                <td className="border p-2">
                                    {report.exitTime}
                                </td>

                                <td className="border p-2">
                                    {report.duration}
                                </td>

                                <td className="border p-2">
                                    {report.amountPaid}
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    );
}

export default Reports;