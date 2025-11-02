import React from "react";

const featuredRecipes = [
    {
        id: 1,
        title: "Classic Margherita Pizza",
        description: "A timeless Italian pizza with fresh mozzarella, basil, and tomato sauce.",
        img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Spicy Thai Noodles",
        description: "Rice noodles tossed in a spicy, tangy sauce with fresh veggies and herbs.",
        img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fFNwaWN5JTIwVGhhaSUyME5vb2RsZXN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 3,
        title: "Chocolate Lava Cake",
        description: "Decadent chocolate cake with a gooey molten center, served warm.",
        img: "https://media.istockphoto.com/id/544716244/photo/warm-chocolate-lava-cake-with-molten-center-and-red-currants.webp?a=1&b=1&s=612x612&w=0&k=20&c=LJLYYuVRRWLW2ODCdrF_Fcxrg-DVijWHnfzwtyehqCM="
    }
];
const Home = () => {
  return (
    <div className="animate-fade-in">
        <div className="text-center p-8 md:p-12 bg-rose-50 rounded-2xl mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-rose-800 mb-4">Welcome to  Recipes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Discover mouth-watering recipes from world-class chefs. Your next culinary adventure starts here!</p>
        </div>
        
        <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Featured Recipes</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRecipes.map(recipe => (
                <div key={recipe.id} className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                    <img src={recipe.img} alt={recipe.title} className="w-full h-48   object-cover"/>
                    <div className="p-6">
                        <h4 className="text-xl font-bold text-gray-900 mb-2">{recipe.title}</h4>
                        <p className="text-gray-600">{recipe.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default Home ;