const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const db = require("./database/db");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   REGISTER
========================= */

app.post("/register", (req, res) => {

    bcrypt.hash(req.body.password, 10)

    .then((hashedPassword) => {

        const sql =
        "INSERT INTO users(username,password) VALUES(?,?)";

        db.query(
            sql,
            [req.body.username, hashedPassword],

            (err, result) => {

                if(err){
                    res.json(err);
                }

                else{
                    res.json({
                        message: "User Registered"
                    });
                }

            }
        );

    });

});

/* =========================
   LOGIN
========================= */

app.post("/login", (req, res) => {

    const sql =
    "SELECT * FROM users WHERE username=?";

    db.query(
        sql,
        [req.body.username],

        (err, result) => {

            if(err){
                return res.json(err);
            }

            if(result.length == 0){

                return res.json({
                    message: "User not found"
                });

            }

            bcrypt.compare(
                req.body.password,
                result[0].password
            )

            .then((same) => {

                if(same){

                    res.json({
                        message: "Login Success"
                    });

                }

                else{

                    res.json({
                        message: "Wrong Password"
                    });

                }

            });

        }
    );

});

/* =========================
   CREATE SLOT
========================= */

app.post("/slot", (req, res) => {

    const sql =
    "INSERT INTO parking_slots(slotNumber,slotStatus) VALUES(?,?)";

    db.query(
        sql,
        [
            req.body.slotNumber,
            req.body.slotStatus
        ],

        (err, result) => {

            if(err){
                res.json(err);
            }

            else{
                res.json({
                    message: "Slot Created"
                });
            }

        }
    );

});

/* =========================
   GET SLOTS
========================= */

app.get("/slot", (req, res) => {

    const sql =
    "SELECT * FROM parking_slots";

    db.query(sql, (err, result) => {

        if(err){
            res.json(err);
        }

        else{
            res.json(result);
        }

    });

});

/* =========================
   CREATE CAR
========================= */

app.post("/car", (req, res) => {

    const sql =
    "INSERT INTO cars(plateNumber,driverName,phoneNumber) VALUES(?,?,?)";

    db.query(
        sql,
        [
            req.body.plateNumber,
            req.body.driverName,
            req.body.phoneNumber
        ],

        (err, result) => {

            if(err){
                res.json(err);
            }

            else{
                res.json({
                    message: "Car Saved"
                });
            }

        }
    );

});

/* =========================
   GET CARS
========================= */

app.get("/car", (req, res) => {

    const sql =
    "SELECT * FROM cars";

    db.query(sql, (err, result) => {

        if(err){
            res.json(err);
        }

        else{
            res.json(result);
        }

    });

});

/* =========================
   CREATE PARKING RECORD
========================= */

app.post("/parking-record", (req, res) => {

    const entry =
    new Date(req.body.entryTime);

    const exit =
    new Date(req.body.exitTime);

    const duration =
    Math.ceil((exit - entry) / (1000 * 60 * 60));

    const sql =
    `INSERT INTO parking_records
    (entryTime,exitTime,duration,slotId,carId)
    VALUES(?,?,?,?,?)`;

    db.query(
        sql,
        [
            req.body.entryTime,
            req.body.exitTime,
            duration,
            req.body.slotId,
            req.body.carId
        ],

        (err, result) => {

            if(err){
                return res.json(err);
            }

            const amount =
            duration * 500;

            const paymentSql =
            `INSERT INTO payments
            (amountPaid,paymentDate,parkingRecordId)
            VALUES(?,?,?)`;

            db.query(
                paymentSql,
                [
                    amount,
                    new Date(),
                    result.insertId
                ],

                (paymentError, paymentResult) => {

                    if(paymentError){
                        res.json(paymentError);
                    }

                    else{

                        res.json({
                            message: "Parking Saved",
                            duration: duration,
                            amount: amount
                        });

                    }

                }
            );

        }
    );

});

/* =========================
   REPORT
========================= */

app.get("/report", (req, res) => {

    const sql = `
    SELECT
    payments.id,
    cars.plateNumber,
    cars.driverName,
    parking_records.entryTime,
    parking_records.exitTime,
    parking_records.duration,
    payments.amountPaid,
    payments.paymentDate

    FROM payments

    INNER JOIN parking_records
    ON payments.parkingRecordId =
    parking_records.id

    INNER JOIN cars
    ON parking_records.carId =
    cars.id
    `;

    db.query(sql, (err, result) => {

        if(err){
            res.json(err);
        }

        else{
            res.json(result);
        }

    });

});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});