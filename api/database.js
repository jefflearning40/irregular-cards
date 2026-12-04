"use strict";

const mysql = require("mysql2");


const database = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "irregular_cards",

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});


database.getConnection(
    (error, connection) =>
    {
        if (error)
        {
            console.error(
                "Erreur de connexion MySQL :",
                error.message
            );

            return;
        }


        console.log(
            "Connexion MySQL réussie"
        );


        connection.release();
    }
);


module.exports = database;