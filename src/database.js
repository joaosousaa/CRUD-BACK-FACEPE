const mysql = require('mysql2');

const database = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: 'root',  
  database: 'escola' 
});

database.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao MySQL:', err);
    return;
  }
  console.log('Conectado ao MySQL!');
});

module.exports = database;
