import React from 'react';

const CompanyTable = ({ companies, onEdit, onDelete }) => {
  return (
    <table border="1" style={{ marginTop: 20 }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Address</th>
          <th>City</th>
          <th>State</th>
          <th>Country</th>
          <th>Pincode</th>
          <th>Contact Name</th>
          <th>Email</th>
          <th>Mobile</th>
          <th>Bill Contact</th>
          <th>GST No</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {companies.map((c) => (
          <tr key={c.id}>
            <td>{c.company_name}</td>
            <td>{c.address}</td>
            <td>{c.city}</td>
            <td>{c.state}</td>
            <td>{c.country}</td>
            <td>{c.pincode}</td>
            <td>{c.contact_name}</td>
            <td>{c.contact_email}</td>
            <td>{c.contact_mobile}</td>
            <td>{c.contact_on_bill}</td>
            <td>{c.gst_no}</td>
            <td>
              <button onClick={() => onEdit(c)}>Edit</button>
              <button onClick={() => onDelete(c.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CompanyTable;
