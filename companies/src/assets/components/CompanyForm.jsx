import React from 'react';

const CompanyForm = ({ form, onChange, onSubmit, isEditing }) => {
  return (
    <form onSubmit={onSubmit}>
      <input name="company_name" value={form.company_name} onChange={onChange} placeholder="Company Name" required />
      <input name="address" value={form.address} onChange={onChange} placeholder="Address" />
      <input name="country" value={form.country} onChange={onChange} placeholder="Country" />
      <input name="state" value={form.state} onChange={onChange} placeholder="State" />
      <input name="city" value={form.city} onChange={onChange} placeholder="City" />
      <input name="pincode" value={form.pincode} onChange={onChange} placeholder="Pincode" />
      <input name="contact_name" value={form.contact_name} onChange={onChange} placeholder="Contact Person Name" />
      <input name="contact_email" value={form.contact_email} onChange={onChange} placeholder="Contact Person Email" />
      <input name="contact_mobile" value={form.contact_mobile} onChange={onChange} placeholder="Contact Person Mobile" />
      <input name="contact_on_bill" value={form.contact_on_bill} onChange={onChange} placeholder="Contact No on Bill" />
      <input name="gst_no" value={form.gst_no} onChange={onChange} placeholder="GST Number" />
      <button type="submit">{isEditing ? 'Update' : 'Add'} Company</button>
    </form>
  );
};

export default CompanyForm;
