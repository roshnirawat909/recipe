import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; // Added Navigate for redirect
import Home from '../components/Home';
import Chef from '../components/Chef';
import AddRecipe from '../components/AddRecipe';

const AppNavLinks = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} /> 
      <Route path="/home" element={<Home />} />
      <Route path="/chef" element={<Chef />} />
      <Route path="/add-recipe" element={<AddRecipe />} />
      <Route path="*" element={<div className="p-8 text-center text-gray-500">404 - Page Not Found</div>} /> {/* Catch-all */}
    </Routes>
  );
};

export default AppNavLinks;
