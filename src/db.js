import { Pool } from "pg";

const pool = new Pool({
    port: 5432,
    host: "localhost",
    user: "postgres",
    password: "123456",
    database: "new_proyect_db"
});

pool.on("connect", () => {
    console.log("Base de datos conectado exitosamente");
});

export default pool;