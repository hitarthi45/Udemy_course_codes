import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CompanyForm from "./assets/components/CompanyForm";
import CompanyTable from "./assets/components/CompanyTable";
import './App.css';

const initialForm = {
  company_name: '', address: '', country: '', state: '', city: '', pincode: '',
  contact_name: '', contact_email: '', contact_mobile: '',
  contact_on_bill: '', gst_no: ''
};

function App() {
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);

  const fetchCompanies = () => {
    axios.get('http://localhost:5000/api/companies')
      .then(res => setCompanies(res.data));
  };

  useEffect(() => { fetchCompanies(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editId ? axios.put : axios.post;
    const url = editId
      ? `http://localhost:5000/api/companies/${editId}`
      : 'http://localhost:5000/api/companies';

    method(url, form).then(() => {
      setForm(initialForm);
      setEditId(null);
      fetchCompanies();
    });
  };

  const handleEdit = (company) => {
    setForm(company);
    setEditId(company.id);
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/companies/${id}`)
      .then(fetchCompanies);
  };

  return (
    <div className="container">
      <h1>Company CRUD Manager</h1>
      <CompanyForm form={form} onChange={handleChange} onSubmit={handleSubmit} isEditing={!!editId} />
      <CompanyTable companies={companies} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;

