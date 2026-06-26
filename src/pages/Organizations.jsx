import React from 'react';
import { Link } from 'react-router-dom';

const orgs = [
  {
    category: 'Environment',
    name: 'Green Earth NGO',
    location: 'Mumbai',
    description: 'Focusing on urban afforestation, beach cleanups, and waste management drives.',
  },
  {
    category: 'Education',
    name: 'Education for All',
    location: 'Delhi',
    description: 'Providing educational support, books, and tuition-free training to underprivileged kids.',
  },
  {
    category: 'Health',
    name: 'Heal Foundation',
    location: 'Bangalore',
    description: 'Organizing primary healthcare camps and mental health awareness programs.',
  },
  {
    category: 'Women Empowerment',
    name: 'Empower Women',
    location: 'Pune',
    description: 'Helping women learn financial literacy, vocational crafts, and technical skills.',
  },
  {
    category: 'Animal Welfare',
    name: 'Care Animal Welfare',
    location: 'Chennai',
    description: 'Rescue, treatment, and rehabilitation of abandoned street dogs and cats.',
  },
  {
    category: 'Community Service',
    name: 'Hands Together',
    location: 'Hyderabad',
    description: 'Mobilizing community kitchens, clothing distribution, and shelter support.',
  },
];

const testimonials = [
  {
    quote: '"ImpactBridge helped me find an NGO where I taught underprivileged students."',
    name: 'Priya Sharma',
    role: 'Volunteer',
  },
  {
    quote: '"We found amazing volunteers for our beach cleanup campaign within days."',
    name: 'Green Earth NGO',
    role: 'Organization',
  },
  {
    quote: '"The platform made it easy to contribute my design skills to meaningful projects."',
    name: 'Rohan Patel',
    role: 'Designer Volunteer',
  },
];

function Organizations() {
  return (
    <div className="min-h-screen bg-brand-light">

      {/* Hero Header */}
      <section className="py-[80px]">
        <div className="w-[90%] max-w-[900px] mx-auto text-center">
          <span className="bg-[rgba(94,80,63,0.15)] text-brand-brown px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5 inline-block">
            Partner Networks
          </span>
          <h1 className="text-[2.8rem] md:text-[3.2rem] font-bold text-brand-dark mb-4 leading-tight">
            Our Organizations
          </h1>
          <p className="text-gray-500 text-base max-w-[520px] mx-auto leading-relaxed">
            We partner with verified non-profits, student clubs, and charity foundations
            to match your skills with real causes.
          </p>
        </div>
      </section>

      {/* Organization Cards */}
      <section className="pb-[80px]">
        <div className="w-[90%] max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {orgs.map((org) => (
            <div
              key={org.name}
              className="bg-white rounded-brand shadow-brand p-6 flex flex-col gap-3"
            >
              <span className="text-xs font-semibold text-brand-brown bg-[rgba(198,172,143,0.2)] px-3 py-1 rounded-full self-start">
                {org.category}
              </span>
              <h3 className="text-[1.1rem] font-bold text-brand-dark">{org.name}</h3>
              <p className="text-sm text-gray-400 flex items-center gap-1">
                <i className="fa-solid fa-location-dot text-red-400 text-xs"></i>
                {org.location}
              </p>
              <p className="text-sm text-gray-500 leading-relaxed flex-1">{org.description}</p>
              <Link
                to="/opportunities"
                className="mt-2 block text-center py-2.5 border border-brand-dark text-brand-dark rounded-[8px] text-sm font-semibold hover:bg-brand-dark hover:text-white transition-colors duration-200"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-[80px] bg-white">
        <div className="w-[90%] max-w-[1000px] mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-[2.2rem] font-bold text-brand-dark mb-2">Success Stories</h2>
            <p className="text-gray-400 text-sm">Hear from our community about their journey and impact.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-brand-light rounded-brand p-6 flex flex-col gap-4">
                <p className="text-sm text-gray-600 italic leading-relaxed">{t.quote}</p>
                <div>
                  <p className="font-bold text-brand-dark text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default Organizations;
