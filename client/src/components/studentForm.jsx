import React, { useState } from 'react';
import axiosInstance from '../api/axiosConfig';

const StudentForm = ({ onStudentAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    class_name: '',
    interests: '',
    aptitude_score: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const dataToSubmit = {
        ...formData,
        aptitude_score: parseFloat(formData.aptitude_score),
      };

      const response = await axiosInstance.post('/students/', dataToSubmit);
      setSuccess('Student added successfully!');
      setFormData({
        name: '',
        class_name: '',
        interests: '',
        aptitude_score: '',
      });
      onStudentAdded(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Add Student Assessment</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter student name"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Class</label>
          <input
            type="text"
            name="class_name"
            value={formData.class_name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter class (e.g., 10th, 12th)"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Interests</label>
          <input
            type="text"
            name="interests"
            value={formData.interests}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter interests (e.g., Science, Arts)"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Aptitude Score (0-100)</label>
          <input
            type="number"
            name="aptitude_score"
            value={formData.aptitude_score}
            onChange={handleChange}
            required
            min="0"
            max="100"
            step="0.01"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter score"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition duration-200 font-medium"
        >
          {loading ? 'Adding...' : 'Add Student'}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;