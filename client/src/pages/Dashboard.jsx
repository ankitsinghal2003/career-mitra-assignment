import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import StudentForm from '../components/studentForm';
import StudentList from '../components/StudentList';

const Dashboard = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleStudentAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <StudentForm onStudentAdded={handleStudentAdded} />
          </div>
          
          {/* List Section */}
          <div className="lg:col-span-2">
            <StudentList refresh={refreshKey} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;