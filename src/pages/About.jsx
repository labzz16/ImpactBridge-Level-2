import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: 'fa-magnifying-glass',
    title: 'Discover Opportunities',
    text: 'Explore volunteering opportunities tailored to your interests.',
  },
  {
    icon: 'fa-seedling',
    title: 'Create Impact',
    text: 'Support causes that improve communities and lives.',
  },
  {
    icon: 'fa-briefcase',
    title: 'Build Experience',
    text: 'Gain valuable real-world experience while helping others.',
  },
  {
    icon: 'fa-users',
    title: 'Grow Network',
    text: 'Connect with organizations, mentors, and volunteers.',
  },
];

const stats = [
  { value: '500+', label: 'Volunteers' },
  { value: '120+', label: 'Organizations' },
  { value: '300+', label: 'Projects Completed' },
  { value: '20+', label: 'Cities Covered' },
];

const team = [
  { name: 'Aarav Shah', role: 'Founder & CEO', initials: 'AS' },
  { name: 'Meera Iyer', role: 'Head of Partnerships', initials: 'MI' },
  { name: 'Ravi Kumar', role: 'Tech Lead', initials: 'RK' },
];

function About() {
  return (
    <div className="min-h-screen bg-brand-light">

      {/* Hero Header */}
      <section className="py-[80px]">
        <div className="w-[90%] max-w-[900px] mx-auto text-center">
          <span className="bg-[rgba(94,80,63,0.15)] text-brand-brown px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5 inline-block">
            Our Mission
          </span>
          <h1 className="text-[2.8rem] md:text-[3.2rem] font-bold text-brand-dark mb-4 leading-tight">
            Why ImpactBridge?
          </h1>
          <p className="text-gray-500 text-base max-w-[540px] mx-auto leading-relaxed">
            Connecting skills, time, and passion with verified non-profits and causes that matter in real-time.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="w-[90%] max-w-[1000px] mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-brand shadow-brand p-6 flex flex-col gap-3">
              <i className={`fa-solid ${f.icon} text-brand-brown text-xl`}></i>
              <h3 className="font-bold text-brand-dark text-[0.95rem]">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-[70px] bg-brand-dark">
        <div className="w-[90%] max-w-[900px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <h3 className="text-[2.5rem] font-bold text-brand-accent">{s.value}</h3>
              <p className="text-sm text-white mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="py-[80px]">
        <div className="w-[90%] max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[2rem] font-bold text-brand-dark mb-4">Our Story</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              ImpactBridge was founded with a simple belief — every person has skills and time to give,
              and every cause deserves the right people. We built this platform to make that connection seamless.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              Whether you're a student looking to gain experience, a professional wanting to give back,
              or an NGO searching for dedicated volunteers — ImpactBridge is your home.
            </p>
          </div>
          <div className="bg-white rounded-brand shadow-brand p-8 flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <i className="fa-solid fa-bullseye text-brand-brown text-lg mt-1"></i>
              <div>
                <h4 className="font-bold text-brand-dark text-sm mb-1">Skill-Based Matching</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Volunteers are matched by skills, interests, and availability.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <i className="fa-solid fa-handshake text-brand-brown text-lg mt-1"></i>
              <div>
                <h4 className="font-bold text-brand-dark text-sm mb-1">Verified Organizations</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Every partner NGO is verified to ensure trust and safety.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <i className="fa-solid fa-shield-halved text-brand-brown text-lg mt-1"></i>
              <div>
                <h4 className="font-bold text-brand-dark text-sm mb-1">Safe & Transparent</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Privacy-first platform with clear communication channels.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-[70px] bg-white">
        <div className="w-[90%] max-w-[900px] mx-auto">
          <h2 className="text-[2rem] font-bold text-brand-dark text-center mb-10">Meet the Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.name} className="bg-brand-light rounded-brand p-6 text-center">
                <div className="w-16 h-16 bg-brand-dark text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {t.initials}
                </div>
                <h4 className="font-bold text-brand-dark">{t.name}</h4>
                <p className="text-sm text-gray-400 mt-1">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[70px] text-center">
        <h2 className="text-[1.8rem] font-bold text-brand-dark mb-3">Ready to Make an Impact?</h2>
        <p className="text-gray-400 text-sm mb-6">Join thousands of volunteers and organizations already on the platform.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            to="/register"
            state={{ defaultRole: 'volunteer' }}
            className="px-7 py-3 bg-brand-dark text-white rounded-[10px] font-semibold text-sm hover:bg-brand-brown transition-colors duration-200"
          >
            Become a Volunteer
          </Link>
          <Link
            to="/register"
            state={{ defaultRole: 'organization' }}
            className="px-7 py-3 border-2 border-brand-dark text-brand-dark rounded-[10px] font-semibold text-sm hover:bg-brand-dark hover:text-white transition-colors duration-200"
          >
            Register Organization
          </Link>
        </div>
      </section>

    </div>
  );
}

export default About;
