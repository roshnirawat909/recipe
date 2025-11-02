import React, { useState } from "react";


const AddRecipe = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
      e.preventDefault();
      setSubmitted(true);
      setTimeout(() => {
          setSubmitted(false);
          e.target.reset();
      }, 3000);
  };
    
  if (submitted) {
      return (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-2xl text-center shadow-lg animate-fade-in">
              <h3 className="text-2xl font-bold">Thank You!</h3>
              <p>Your delicious recipe has been submitted for review.</p>
          </div>
      )
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Share Your Recipe</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="recipeName" className="block text-sm font-bold text-gray-700 mb-1">Recipe Name</label>
          <input type="text" id="recipeName" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-rose-500 focus:border-rose-500"/>
        </div>
        <div>
          <label htmlFor="ingredients" className="block text-sm font-bold text-gray-700 mb-1">Ingredients (comma separated)</label>
          <textarea id="ingredients" rows="4" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-rose-500 focus:border-rose-500"></textarea>
        </div>
        <div>
          <label htmlFor="instructions" className="block text-sm font-bold text-gray-700 mb-1">Instructions</label>
          <textarea id="instructions" rows="6" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-rose-500 focus:border-rose-500"></textarea>
        </div>
        <div>
          <button type="submit" className="w-full bg-rose-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-transform transform hover:scale-105">
            Submit Recipe
          </button>
        </div>
      </form>
    </div>
  );
};
export default AddRecipe;