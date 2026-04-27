"use client";
import React, { useState, useEffect } from 'react';

const Navbar = () => (
  <nav className="bg-[#406aaf] text-white shadow-md sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
      <span className="text-xl font-bold text-[#ffe8be]">Akbar Anvasa Faraby</span>
      <ul className="flex space-x-4">
        <li><a href="#" className="rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-[#427ab5] hover:text-[#f7dd7d]">Home</a></li>
        <li><a href="#" className="rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-[#427ab5] hover:text-[#f7dd7d]">Profile</a></li>
        <li><a href="#" className="rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-[#427ab5] hover:text-[#f7dd7d]">About Me</a></li>
      </ul>
    </div>
  </nav>
);

const CardList = () => {
  const response = {
    page: 1,
    results: [
      {
        userId: 1,
        id: 1,
        title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        body: "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto",
        image: "https://picsum.photos/500",
      },
      {
        userId: 1,
        id: 2,
        title: "qui est esse",
        body: "est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores neque fugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis qui aperiam non debitis possimus qui neque nisi nulla",
        image: "https://picsum.photos/500",
      },
      {
        userId: 1,
        id: 3,
        title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
        body: "et iusto sed quo iure voluptatem occaecati omnis eligendi aut ad voluptatem doloribus vel accusantium quis pariatur molestiae porro eius odio et labore et velit aut",
        image: "https://picsum.photos/500",
      },
      {
        userId: 1,
        id: 4,
        title: "eum et est occaecati",
        body: "ullam et saepe reiciendis voluptatem adipisci sit amet autem assumenda provident rerum culpa quis hic commodi nesciunt rem tenetur doloremque ipsam iure quis sunt voluptatem rerum illo velit",
        image: "https://picsum.photos/500",
      },
      {
        userId: 1,
        id: 5,
        title: "nesciunt quas odio",
        body: "repudiandae veniam quaerat sunt sed alias aut fugiat sit autem sed est voluptatem omnis possimus esse voluptatibus quis est aut tenetur dolor neque",
        image: "https://picsum.photos/500",
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Featured Posts</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {response.results.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col">
            
            <div className="relative h-48 w-full">
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-gray-900 mb-3 capitalize line-clamp-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">
                {item.body}
              </p>
              
              <div className="mt-auto pt-4">
                <button className="text-[#427ab5] font-semibold text-sm hover:text-[#406aaf]">
                  Read More →
                </button>
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

const CounterDemo = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`Angka ${count} habis dibagi 10!`);
    }
  }, [count]); 

  return (
    <div className="flex flex-col items-center justify-center p-10 bg-white rounded-2xl shadow-sm border border-gray-100 my-10 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Counter Demo</h2>
      <p className="text-gray-500 text-sm mb-6">useState & useEffect Implementation</p>
      
      <div className="text-6xl font-black text-[#406aaf] mb-8 tracking-tighter">
        {count}
      </div>

      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setCount(count - 1)}
          className="w-12 h-12 flex items-center justify-center bg-[#f7dd7d] text-[#406aaf] rounded-full hover:bg-[#427ab5] hover:text-white transition-all font-bold text-xl shadow-sm"
        >
          -
        </button>

        <button 
          onClick={() => setCount(0)}
          className="px-6 py-2 bg-[#406aaf] text-white rounded-lg hover:bg-[#427ab5] transition-all font-medium text-sm uppercase tracking-wider"
        >
          Reset
        </button>

        <button 
          onClick={() => setCount(count + 1)}
          className="w-12 h-12 flex items-center justify-center bg-[#f7dd7d] text-[#406aaf] rounded-full hover:bg-[#427ab5] hover:text-white transition-all font-bold text-xl shadow-sm"
        >
          +
        </button>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="min-h-screen bg-[#ffe8be]">
      <Navbar /> 
      <main>
        <CardList /> 
        <CounterDemo />
      </main>
    </div>
  );
};

export default App;