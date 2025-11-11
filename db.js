const mysql = require('mysql');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // sua senha do MySQL
  database: 'Farmacia', // MUDEI: Era 'TrabalhoCrud', agora 'Farmacia'
  port: 3306
});

module.exports = db;