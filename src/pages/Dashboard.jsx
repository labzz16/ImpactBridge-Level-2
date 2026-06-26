import React from 'react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Applications Sent', value: '4', icon: 'fa-paper-plane', color: 'text-blue-500' },
  { label: 'Opportunities Saved', value: '7', icon: 'fa-bookmark', color: 'text-brand-brown' },
  { label: 'Projects Completed', value: '2', icon: 'fa-circle-check', color: 'text-green-500' },
  { label: 'Hours Volunteered', value: '18', icon: 'fa-clock', color: 'text-purple-500' },
];

const recentActivity = [
  { title: 'Applied to Frontend Developer Volunteer', org: 'Green Earth NGO', date: 'June 24, 2026', status: 'Pending', statusColor: 'text-yellow-600 bg-yellow-50' },
  { title: 'Applied to Content Writer', org: 'Health For All', date: 'June 20, 2026', status: 'Accepted', statusColor: 'text-green-700 bg-green-50' },
  { title: 'Applied to Teaching Assistant', org: 'Teach For India', date: 'June 15, 2026', status: 'Accepted', statusColor: 'text-green-700 bg-green-50' },
  { title: 'Applied to Event Coordinator', org: 'Community First', date: 'June 10, 2026', status: 'Rejected', statusColor: 'text-red-600 bg-red-50' },
];

const recommended = [
  { title: 'Graphic Designer', org: 'Teach For India', location: 'Mumbai', icon: '🎨' },
  { title: 'Social Media Manager', org: 'Women Rise Foundation', location: 'Remote', icon: '📱' },
  { title: 'Photography Volunteer', org: 'Wildlife Trust', location: 'Bangalore', icon: '📷' },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-brand-light">
      {/* Page Header */}
      <section className="bg-brand-dark py-[50px]">
        <div className="w-[90%] max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-[2rem] font-bold text-white mb-1">Welcome back, Volunteer 👋</h1>
            <p className="text-[#c6ac8f] text-sm">Here's a summary of your volunteering journey.</p>
          </div>
          <Link
            to="/opportunities"
            className="px-5 py-2.5 bg-brand-accent text-brand-black rounded-[8px] font-semibold text-sm hover:bg-brand-brown hover:text-white transition-colors duration-200"
          >
            Find Opportunities
          </Link>
        </div>
      </section>

      <section className="py-[50px]">
        <div className="w-[90%] max-w-[1200px] mx-auto flex flex-col gap-8">

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((s) => (
              <div key={s.label} className="bg-white rounded-brand shadow-brand p-6 text-center">
                <i className={`fa-solid ${s.icon} text-[2rem] ${s.color} mb-3`}></i>
                <h3 className="text-[2rem] font-bold text-brand-dark">{s.value}</h3>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="md:col-span-2 bg-white rounded-brand shadow-brand p-6">
              <h2 className="text-lg font-bold text-brand-dark mb-5">Recent Applications</h2>
              <div className="flex flex-col gap-4">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex justify-between items-start border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="font-semibold text-brand-dark text-sm">{item.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.org} · {item.date}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${item.statusColor}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Card */}
            <div className="bg-white rounded-brand shadow-brand p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center text-white text-2xl mb-4">
                <i className="fa-solid fa-user"></i>
              </div>
              <h3 className="font-bold text-brand-dark text-base">Volunteer User</h3>
              <p className="text-xs text-gray-400 mb-4">volunteer@example.com</p>
              <div className="flex flex-col gap-2 w-full text-sm text-left">
                <div className="flex justify-between text-gray-500">
                  <span>Skills</span>
                  <span className="font-medium text-brand-dark">Teaching, Design</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Interest</span>
                  <span className="font-medium text-brand-dark">Education</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Availability</span>
                  <span className="font-medium text-brand-dark">Weekends</span>
                </div>
              </div>
              <Link
                to="/register"
                className="mt-5 w-full text-center py-2 border border-brand-dark text-brand-dark rounded-[8px] text-sm font-semibold hover:bg-brand-dark hover:text-white transition-colors duration-200"
              >
                Edit Profile
              </Link>
            </div>
          </div>

          {/* Recommended Opportunities */}
          <div>
            <h2 className="text-lg font-bold text-brand-dark mb-5">Recommended For You</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recommended.map((r, i) => (
                <div key={i} className="bg-white rounded-brand shadow-brand p-5 flex items-center gap-4 hover:-translate-y-[3px] transition-all duration-200">
                  <span className="text-[2rem]">{r.icon}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-brand-dark text-sm">{r.title}</p>
                    <p className="text-xs text-gray-400">{r.org}</p>
                    <p className="text-xs text-gray-400"><i className="fa-solid fa-location-dot mr-1"></i>{r.location}</p>
                  </div>
                  <Link
                    to="/opportunities"
                    className="px-3 py-1.5 bg-brand-dark text-white rounded-[6px] text-xs font-semibold hover:bg-brand-brown transition-colors duration-200 whitespace-nowrap"
                  >
                    Apply
                  </Link>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Dashboard;
