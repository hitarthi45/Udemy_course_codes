import mysql from 'mysql';

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'companydb'
});

db.connect((err) => {
  if (err) {
    console.error(' DB Connection Failed:', err);
    return;
  }
  console.log(' Connected to MySQL');
});

export default db;

