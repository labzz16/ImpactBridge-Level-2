import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Page Header */}
      <section className="bg-brand-dark py-[70px]">
        <div className="w-[90%] max-w-[1200px] mx-auto text-center">
          <h1 className="text-[2.5rem] font-bold text-white mb-3">Get In Touch</h1>
          <p className="text-[#c6ac8f] text-base max-w-[500px] mx-auto">
            Have a question, feedback, or want to partner with us? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-[70px]">
        <div className="w-[90%] max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-[1.8rem] font-bold text-brand-dark mb-6">Contact Information</h2>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex justify-center items-center flex-shrink-0">
                  <i className="fa-solid fa-envelope text-sm"></i>
                </div>
                <div>
                  <p className="font-semibold text-brand-dark">Email</p>
                  <p className="text-gray-500 text-sm">hello@impactbridge.org</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex justify-center items-center flex-shrink-0">
                  <i className="fa-solid fa-phone text-sm"></i>
                </div>
                <div>
                  <p className="font-semibold text-brand-dark">Phone</p>
                  <p className="text-gray-500 text-sm">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex justify-center items-center flex-shrink-0">
                  <i className="fa-solid fa-location-dot text-sm"></i>
                </div>
                <div>
                  <p className="font-semibold text-brand-dark">Address</p>
                  <p className="text-gray-500 text-sm">123 Impact Street, Bangalore, India — 560001</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="font-semibold text-brand-dark mb-3">Follow Us</p>
              <div className="flex gap-4">
                <a href="#" className="w-9 h-9 bg-brand-dark rounded-full flex items-center justify-center text-white hover:bg-brand-brown transition-colors duration-200">
                  <i className="fab fa-linkedin text-sm"></i>
                </a>
                <a href="#" className="w-9 h-9 bg-brand-dark rounded-full flex items-center justify-center text-white hover:bg-brand-brown transition-colors duration-200">
                  <i className="fab fa-instagram text-sm"></i>
                </a>
                <a href="#" className="w-9 h-9 bg-brand-dark rounded-full flex items-center justify-center text-white hover:bg-brand-brown transition-colors duration-200">
                  <i className="fab fa-github text-sm"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-brand shadow-brand">
            {submitted ? (
              <div className="text-center py-10">
                <i className="fa-solid fa-circle-check text-[4rem] text-green-600 mb-4"></i>
                <h3 className="text-xl font-bold text-brand-dark mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm">We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-6 px-6 py-2 bg-brand-dark text-white rounded-[8px] font-semibold text-sm hover:bg-brand-brown transition-colors duration-200"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-lg font-bold text-brand-dark mb-1">Send a Message</h3>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full p-[13px] border border-gray-300 rounded-[10px] text-sm focus:outline-none focus:border-brand-accent transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full p-[13px] border border-gray-300 rounded-[10px] text-sm focus:outline-none focus:border-brand-accent transition-colors"
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="w-full p-[13px] border border-gray-300 rounded-[10px] text-sm focus:outline-none focus:border-brand-accent transition-colors"
                />
                <textarea
                  name="message"
                  placeholder="Your message..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full p-[13px] border border-gray-300 rounded-[10px] text-sm focus:outline-none focus:border-brand-accent transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="bg-brand-dark text-white py-[13px] rounded-[10px] font-semibold text-sm hover:bg-brand-brown transition-colors duration-200 cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
