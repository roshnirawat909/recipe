import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Chef from './components/Chef';
import AddRecipe from './components/AddRecipe';

export default function App() {
  // State to manage which page is currently visible
  const [currentPage, setCurrentPage] = useState('home');

  // Function to render the correct component based on state
  const renderPage = () => {
    switch (currentPage) {
      case 'chefs':
        return <Chef />;
      case 'add-recipe':
        return <AddRecipe />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-rose-50 font-sans text-gray-800 p-4 sm:p-6 lg:p-8">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="container mx-auto mt-8">
        {renderPage()}
      </main>
      <footer className="text-center mt-12 py-4 text-gray-500">
        <p>Copyright © 2024 React Recipes. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
