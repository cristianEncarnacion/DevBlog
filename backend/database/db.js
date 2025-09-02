import mysql from "mysql2";

const pool = mysql.createPool({
    uri: process.env.MYSQL_PUBLIC_URL
});

export default pool.promise();