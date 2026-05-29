function Dashboard() {

    return (

        <div className="p-5">

            <h1 className="text-4xl font-bold mb-8">
                Parking Space Sales Management System
            </h1>

            <div className="grid grid-cols-3 gap-5">

                <div className="bg-blue-500 text-white p-10 rounded">
                    Cars
                </div>

                <div className="bg-green-500 text-white p-10 rounded">
                    Parking Slots
                </div>

                <div className="bg-red-500 text-white p-10 rounded">
                    Payments
                </div>

            </div>

        </div>

    );
}

export default Dashboard;