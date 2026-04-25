import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import db from './db.js'; // Add `.js` if you're importing another file


const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('API Running!');
});

app.post('/api/companies', (req, res) => {
  const {
    company_name,
    address,
    country,
    state,
    city,
    pincode,
    contact_name,
    contact_email,
    contact_mobile,
    contact_on_bill,
    gst_no
  } = req.body;

  const sql = `
    INSERT INTO companies 
    (company_name, address, country, state, city, pincode, contact_name, contact_email, contact_mobile, contact_on_bill, gst_no)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    company_name,
    address,
    country,
    state,
    city,
    pincode,
    contact_name,
    contact_email,
    contact_mobile,
    contact_on_bill,
    gst_no
  ], (err, result) => {
    if (err) {
      console.error(' Insert error:', err);
      res.status(500).send('Error adding company');
    } else {
      res.send(' Company added');
    }
  });
});

app.listen(5000, () => {
  console.log('🚀 Server running on http://localhost:5000');
});
