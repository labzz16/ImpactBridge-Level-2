import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { label: 'Technology', icon: '💻' },
  { label: 'Education', icon: '📚' },
  { label: 'Creative', icon: '🎨' },
  { label: 'Marketing', icon: '📣' },
  { label: 'Events', icon: '📅' },
  { label: 'Community Service', icon: '🤝' },
  { label: 'Content Writing', icon: '✍️' },
  { label: 'Photography & Media', icon: '📷' },
  { label: 'Disaster Relief', icon: '🚨' },
  { label: 'Food Distribution', icon: '🍎' },
];

function Opportunities() {
  const [search, setSearch] = useState('');

  const filtered = categories.filter((c) =>
    c.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Hero Header */}
      <section className="py-[80px]">
        <div className="w-[90%] max-w-[900px] mx-auto text-center">
          <span className="bg-[rgba(94,80,63,0.15)] text-brand-brown px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5 inline-block">
            Make An Impact
          </span>
          <h1 className="text-[2.8rem] md:text-[3.2rem] font-bold text-brand-dark mb-4 leading-tight">
            Volunteer Opportunities
          </h1>
          <p className="text-gray-500 text-base mb-8 max-w-[520px] mx-auto leading-relaxed">
            Explore and apply for volunteering roles tailored to your unique skills and passion.
          </p>
          {/* Search Bar */}
          <div className="max-w-[500px] mx-auto">
            <input
              type="text"
              placeholder="Search opportunities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-3.5 border border-gray-200 rounded-[12px] text-sm bg-white focus:outline-none focus:border-brand-accent shadow-brand"
            />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="pb-[80px]">
        <div className="w-[90%] max-w-[1100px] mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {filtered.map((cat) => (
              <Link
                key={cat.label}
                to="/register"
                state={{ defaultRole: 'volunteer' }}
                className="bg-white rounded-brand shadow-brand p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-[4px] transition-all duration-200 cursor-pointer"
              >
                <span className="text-[2rem]">{cat.icon}</span>
                <span className="text-sm font-semibold text-brand-dark">{cat.label}</span>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-16 text-sm">No categories match your search.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Opportunities;
