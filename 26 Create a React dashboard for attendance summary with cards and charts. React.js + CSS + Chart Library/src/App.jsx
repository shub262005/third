import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './App.css';

function App() {
  // State to hold static attendance data
  const [attendanceData] = useState({
    totalStudents: 150,
    presentStudents: 120,
    absentStudents: 30,
  });

  // Calculate attendance percentage
  const attendancePercentage = ((attendanceData.presentStudents / attendanceData.totalStudents) * 100).toFixed(1);

  // Data for the Bar Chart
  const barChartData = [
    { name: 'Present', students: attendanceData.presentStudents, fill: '#4CAF50' },
    { name: 'Absent', students: attendanceData.absentStudents, fill: '#F44336' },
  ];

  // Data for the Pie Chart
  const pieChartData = [
    { name: 'Present', value: attendanceData.presentStudents },
    { name: 'Absent', value: attendanceData.absentStudents },
  ];

  // Colors for the Pie Chart slices
  const COLORS = ['#4CAF50', '#F44336'];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Student Attendance Dashboard</h1>
        <p>Simple and interactive attendance summary</p>
      </header>

      {/* Summary Cards Section */}
      <div className="cards-container">
        <div className="card total-card">
          <h3>Total Students</h3>
          <p>{attendanceData.totalStudents}</p>
        </div>
        <div className="card present-card">
          <h3>Present Students</h3>
          <p>{attendanceData.presentStudents}</p>
        </div>
        <div className="card absent-card">
          <h3>Absent Students</h3>
          <p>{attendanceData.absentStudents}</p>
        </div>
        <div className="card percentage-card">
          <h3>Attendance %</h3>
          <p>{attendancePercentage}%</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-container">
        {/* Bar Chart Card */}
        <div className="chart-card">
          <h3>Present vs Absent (Bar Chart)</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="students" isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart Card */}
        <div className="chart-card">
          <h3>Attendance Percentage (Pie Chart)</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  isAnimationActive={false}
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
