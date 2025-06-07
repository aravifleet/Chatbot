// src/api.js

import axios from 'axios';

const BASE_URL = 'http://localhost:5000'; // Update if your backend runs on a different port

// Register User
export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${BASE_URL}/auth/register`, userData);
    return response.data;
  } catch (error) {
    return { error: error.response?.data?.message || 'Registration failed' };
  }
};

// Login User
export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
    return response.data;
  } catch (error) {
    return { error: error.response?.data?.message || 'Login failed' };
  }
};

// Add Timesheet
export const addTimesheet = async (text, token) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/timesheet/add`,
      { text },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return { error: error.response?.data?.message || 'Add Timesheet failed' };
  }
};

// View Timesheet
export const viewTimesheet = async (token) => {
  try {
    const response = await axios.get(`${BASE_URL}/timesheet/view`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return { error: error.response?.data?.message || 'View Timesheet failed' };
  }
};

// Update Timesheet
export const updateTimesheet = async (id, text, token) => {
  try {
    const response = await axios.put(
      `${BASE_URL}/timesheet/update/${id}`,
      { text },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return { error: error.response?.data?.message || 'Update failed' };
  }
};

// Delete Timesheet
export const deleteTimesheet = async (id, token) => {
  try {
    const response = await axios.delete(`${BASE_URL}/timesheet/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return { error: error.response?.data?.message || 'Delete failed' };
  }
};
