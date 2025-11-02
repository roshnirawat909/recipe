import React from "react";


const chefsData = [
  {
    id: 1,
    name: 'Gordon Ramsay',
    bio: 'A world-renowned chef known for his fiery personality and Michelin-starred restaurants.',
    img: 'https://placehold.co/400x400/f87171/ffffff?text=Chef+G',
    recipes: [
      { id: 101, name: 'Beef Wellington' },
      { id: 102, name: 'Scrambled Eggs' },
    ],
  },
  {
    id: 2,
    name: 'Massimo Bottura',
    bio: 'An Italian restaurateur and the chef patron of Osteria Francescana, a three-Michelin-star restaurant.',
    img: 'https://placehold.co/400x400/60a5fa/ffffff?text=Chef+M',
    recipes: [
      { id: 201, name: 'Oops! I Dropped the Lemon Tart' },
      { id: 202, name: 'The Crunchy Part of the Lasagna' },
    ],
  },
  {
    id: 3,
    name: 'Clare Smyth',
    bio: 'The first and only female chef to run a restaurant with three Michelin stars in the UK.',
    img: 'https://placehold.co/400x400/34d399/ffffff?text=Chef+C',
    recipes: [
      { id: 301, name: 'Potato and Roe' },
      { id: 302, name: 'Core-teser' },
    ],
  },
];

 
 const Chef = () => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Culinary Experts</h2>
      <div className="space-y-12">
        {chefsData.map((chef) => (
          <div key={chef.id} className="md:flex items-start bg-white p-8 rounded-2xl shadow-lg gap-8">
            <img 
              src={chef.img} 
              alt={chef.name} 
              className="w-40 h-40 rounded-full object-cover mx-auto md:mx-0 flex-shrink-0 mb-6 md:mb-0 border-4 border-rose-200"
            />
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-2xl font-bold text-rose-600">{chef.name}</h3>
              <p className="text-gray-600 mt-2 mb-4">{chef.bio}</p>
              <h4 className="font-semibold text-gray-700 mb-2">Signature Recipes:</h4>
              <ul className="flex flex-wrap gap-2 justify-center md:justify-start">
                {chef.recipes.map((recipe) => (
                  <li key={recipe.id} className="bg-rose-100 text-rose-800 text-sm font-medium px-3 py-1 rounded-full">
                    {recipe.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Chef;