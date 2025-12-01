// const mysql = require('mysql2/promise');

// const pool = mysql.createPool(process.env.CONNECTION_STRING);

// exports.pool = pool;


// // 2. Função de teste/exemplo de consulta (exports.selectCustomers)
// exports.selectCustomers = async () => {
//     // client.query() retorna [rows, fields]. Usamos o pool.query().
//     const [rows] = await pool.query('SELECT * FROM clientes'); 
//     return rows;
// };