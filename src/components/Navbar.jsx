import React from "react";

const Navbar = ({ currentPage, setCurrentPage }) => {

  const navLinkClasses = (page) =>
    `px-4 py-2 rounded-lg transition-colors duration-300 ${
      currentPage === page
        ? 'bg-rose-500 text-white shadow-md'
        : 'text-gray-600 hover:bg-rose-100'
    }`;

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm rounded-xl p-4 sticky top-4 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-rose-600">React Recipes</h1>
        <div className="flex items-center space-x-4">
          <button onClick={() => setCurrentPage('home')} className={navLinkClasses('home')}>
            Home
          </button>
          <button onClick={() => setCurrentPage('chefs')} className={navLinkClasses('chefs')}>
            Chefs
          </button>
          <button onClick={() => setCurrentPage('add-recipe')} className={navLinkClasses('add-recipe')}>
            Add Recipe
          </button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;