import React, { useState, useEffect } from 'react';
import { Table, Input, Space, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import './App.css';

const companyData = [
  { key: '1', name: 'Microsoft', location: 'USA', employees: 180000 },
  { key: '2', name: 'TCS', location: 'India', employees: 500000 },
  { key: '3', name: 'Google', location: 'USA', employees: 150000 },
  { key: '4', name: 'Infosys', location: 'India', employees: 300000 },
  { key: '5', name: 'Capgemini', location: 'France', employees: 270000 },
];

const App = () => {
  const [searchText, setSearchText] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const filteredData = companyData.filter(item =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: 'Company Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      filters: [
        { text: 'USA', value: 'USA' },
        { text: 'India', value: 'India' },
        { text: 'France', value: 'France' },
      ],
      onFilter: (value, record) => record.location === value,
    },
    {
      title: 'Employees',
      dataIndex: 'employees',
      key: 'employees',
      sorter: (a, b) => a.employees - b.employees,
    },
  ];

  // Optional: apply class to <body> directly
  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
  }, [darkMode]);

  return (
    <div className="main-container">
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Button onClick={() => setDarkMode(!darkMode)}>
          Switch to {darkMode ? 'Light' : 'Dark'} Mode
        </Button>

        <Input
          placeholder="Search by company name"
          prefix={<SearchOutlined />}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <Table
          columns={columns}
          dataSource={filteredData}
          pagination={{ pageSize: 3 }}
          bordered
        />
      </Space>
    </div>
  );
};

export default App;
