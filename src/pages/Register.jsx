import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Register() {
  const location = useLocation();
  const defaultRole = location.state?.defaultRole || 'volunteer';
  const [role, setRole] = useState(defaultRole);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.defaultRole) {
      setRole(location.state.defaultRole);
    }
  }, [location.state]);

  // Volunteer form state
  const [vName, setVName] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vPhone, setVPhone] = useState('');
  const [vLocation, setVLocation] = useState('');
  const [vPassword, setVPassword] = useState('');
  const [vConfirmPassword, setVConfirmPassword] = useState('');
  const [vSkills, setVSkills] = useState({});
  const [vInterest, setVInterest] = useState('Select Interest');
  const [vAvailability, setVAvailability] = useState('Select Availability');

  // Volunteer validation errors state
  const [vNameError, setVNameError] = useState('');
  const [vEmailError, setVEmailError] = useState('');
  const [vPhoneError, setVPhoneError] = useState('');
  const [vPasswordError, setVPasswordError] = useState('');
  const [vPasswordStrength, setVPasswordStrength] = useState('Weak');

  // Organization form state
  const [orgName, setOrgName] = useState('');
  const [orgEmail, setOrgEmail] = useState('');
  const [orgPhone, setOrgPhone] = useState('');
  const [orgCategory, setOrgCategory] = useState('');
  const [orgLocation, setOrgLocation] = useState('');
  const [orgDescription, setOrgDescription] = useState('');

  // Validate Name
  useEffect(() => {
    if (vName.length === 0) {
      setVNameError('');
    } else {
      setVNameError(vName.length < 3 ? 'Name must be at least 3 characters' : '');
    }
  }, [vName]);

  // Validate Email
  useEffect(() => {
    if (vEmail.length === 0) {
      setVEmailError('');
    } else {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setVEmailError(pattern.test(vEmail) ? '' : 'Invalid Email');
    }
  }, [vEmail]);

  // Validate Phone
  useEffect(() => {
    if (vPhone.length === 0) {
      setVPhoneError('');
    } else {
      setVPhoneError(/^\d{10}$/.test(vPhone) ? '' : 'Phone must contain 10 digits');
    }
  }, [vPhone]);

  // Validate Password Strength
  useEffect(() => {
    if (vPassword.length === 0) {
      setVPasswordStrength('Weak');
      return;
    }
    let strength = 'Weak';
    const hasLength = vPassword.length >= 8;
    const hasUpper = /[A-Z]/.test(vPassword);
    const hasLower = /[a-z]/.test(vPassword);
    const hasDigit = /\d/.test(vPassword);
    const hasSpecial = /[^A-Za-z0-9]/.test(vPassword);

    if (hasLength && hasUpper && hasLower && hasDigit) {
      strength = 'Medium';
    }
    if (hasLength && hasUpper && hasLower && hasDigit && hasSpecial) {
      strength = 'Strong';
    }
    setVPasswordStrength(strength);
  }, [vPassword]);

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();

    // Verify confirm password matches
    if (vPassword !== vConfirmPassword) {
      setVPasswordError('Passwords do not match');
      return;
    }

    setVPasswordError('');
    
    // Check if other fields have errors
    if (vNameError || vEmailError || vPhoneError) {
      return;
    }

    setShowModal(true);
  };

  const handleOrganizationSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    navigate('/login');
  };

  const handleSkillChange = (skillName) => {
    setVSkills((prev) => ({
      ...prev,
      [skillName]: !prev[skillName],
    }));
  };

  const availableSkills = [
    'Frontend Development',
    'Backend Development',
    'Graphic Design',
    'Photography',
    'Teaching',
    'Marketing',
    'Fundraising',
    'Content Writing',
    'Event Management',
  ];

  return (
    <div className="bg-brand-light min-h-screen flex justify-center items-center px-5 py-[40px] select-none">
      <div className="w-full max-w-[550px]">
        <div className="bg-[#fff] p-10 rounded-[20px] shadow-brand">
          {/* Logo */}
          <Link to="/" className="flex justify-center items-center gap-[10px] text-[1.8rem] font-bold text-brand-dark mb-[25px]">
            <i className="fa-solid fa-hand-holding-heart text-brand-accent"></i>
            <span>ImpactBridge</span>
          </Link>

          {/* Role Toggle Selector */}
          <div className="flex justify-center gap-[30px] mb-[25px]">
            <label className="flex items-center gap-[8px] cursor-pointer text-brand-dark text-[0.95rem] select-none">
              <input
                type="radio"
                name="role"
                value="volunteer"
                checked={role === 'volunteer'}
                onChange={() => setRole('volunteer')}
                className="w-4 h-4 text-brand-dark border-gray-300 focus:ring-brand-accent cursor-pointer"
              />
              Volunteer
            </label>
            <label className="flex items-center gap-[8px] cursor-pointer text-brand-dark text-[0.95rem] select-none">
              <input
                type="radio"
                name="role"
                value="organization"
                checked={role === 'organization'}
                onChange={() => setRole('organization')}
                className="w-4 h-4 text-brand-dark border-gray-300 focus:ring-brand-accent cursor-pointer"
              />
              Organization
            </label>
          </div>

          {/* Volunteer Form */}
          {role === 'volunteer' && (
            <form onSubmit={handleVolunteerSubmit} className="flex flex-col">
              <div className="mb-[15px]">
                <input
                  type="text"
                  placeholder="Full name"
                  value={vName}
                  onChange={(e) => setVName(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
                {vNameError && <small className="text-[#dc3545] text-[0.85rem] mt-1 block">{vNameError}</small>}
              </div>

              <div className="mb-[15px]">
                <input
                  type="email"
                  placeholder="Email address"
                  value={vEmail}
                  onChange={(e) => setVEmail(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
                {vEmailError && <small className="text-[#dc3545] text-[0.85rem] mt-1 block">{vEmailError}</small>}
              </div>

              <div className="mb-[15px]">
                <input
                  type="text"
                  placeholder="Phone number"
                  value={vPhone}
                  onChange={(e) => setVPhone(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
                {vPhoneError && <small className="text-[#dc3545] text-[0.85rem] mt-1 block">{vPhoneError}</small>}
              </div>

              <div className="mb-[15px]">
                <input
                  type="text"
                  placeholder="Location"
                  value={vLocation}
                  onChange={(e) => setVLocation(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
              </div>

              <div className="mb-[15px]">
                <input
                  type="password"
                  placeholder="Password"
                  value={vPassword}
                  onChange={(e) => setVPassword(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
                {vPassword.length > 0 && (
                  <div id="strength" className="font-semibold text-brand-brown text-sm mt-1">
                    Password Strength: {vPasswordStrength}
                  </div>
                )}
              </div>

              <div className="mb-[15px]">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={vConfirmPassword}
                  onChange={(e) => setVConfirmPassword(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
                {vPasswordError && <small className="text-[#dc3545] text-[0.85rem] mt-1 block">{vPasswordError}</small>}
              </div>

              <h3 className="text-brand-dark font-bold text-[1.1rem] mt-[15px] mb-[15px] select-none">Skills</h3>

              {/* Skills Checkbox Grid */}
              <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[12px] mb-[25px] select-none">
                {availableSkills.map((skill) => (
                  <label key={skill} className="flex items-center gap-[8px] text-brand-dark text-[0.95rem] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!vSkills[skill]}
                      onChange={() => handleSkillChange(skill)}
                      className="w-auto rounded border-gray-300 text-brand-dark focus:ring-brand-accent cursor-pointer"
                    />
                    {skill}
                  </label>
                ))}
              </div>

              {/* Interest Selector */}
              <div className="mb-[15px]">
                <select
                  value={vInterest}
                  onChange={(e) => setVInterest(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base bg-white focus:outline-none focus:border-brand-accent transition-colors"
                >
                  <option>Select Interest</option>
                  <option>Environment</option>
                  <option>Education</option>
                  <option>Health</option>
                  <option>Women Empowerment</option>
                  <option>Animal Welfare</option>
                  <option>Community Service</option>
                </select>
              </div>

              {/* Availability Selector */}
              <div className="mb-[15px]">
                <select
                  value={vAvailability}
                  onChange={(e) => setVAvailability(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base bg-white focus:outline-none focus:border-brand-accent transition-colors"
                >
                  <option>Select Availability</option>
                  <option>Weekdays</option>
                  <option>Weekends</option>
                  <option>Part Time</option>
                  <option>Full Time</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-brand-dark text-white p-[14px] rounded-[10px] font-semibold text-base cursor-pointer hover:bg-brand-brown transition-colors duration-300"
              >
                Register Volunteer
              </button>

              <p className="text-center mt-[25px] text-brand-dark text-base">
                Already have an account?{' '}
                <Link to="/login" className="text-brand-brown font-semibold hover:underline">
                  Login
                </Link>
              </p>
            </form>
          )}

          {/* Organization Form */}
          {role === 'organization' && (
            <form onSubmit={handleOrganizationSubmit} className="flex flex-col animate-[fadeIn_0.3s_ease-out]">
              <div className="mb-[15px]">
                <input
                  type="text"
                  placeholder="Organization Name"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
              </div>

              <div className="mb-[15px]">
                <input
                  type="email"
                  placeholder="Email Address"
                  value={orgEmail}
                  onChange={(e) => setOrgEmail(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
              </div>

              <div className="mb-[15px]">
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={orgPhone}
                  onChange={(e) => setOrgPhone(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
              </div>

              <div className="mb-[15px]">
                <input
                  type="text"
                  placeholder="Organization Category"
                  value={orgCategory}
                  onChange={(e) => setOrgCategory(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
              </div>

              <div className="mb-[15px]">
                <input
                  type="text"
                  placeholder="Location"
                  value={orgLocation}
                  onChange={(e) => setOrgLocation(e.target.value)}
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
              </div>

              <div className="mb-[15px]">
                <textarea
                  placeholder="Organization Description"
                  value={orgDescription}
                  onChange={(e) => setOrgDescription(e.target.value)}
                  rows="4"
                  className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent transition-colors resize-none h-[120px]"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-brand-dark text-white p-[14px] rounded-[10px] font-semibold text-base cursor-pointer hover:bg-brand-brown transition-colors duration-300"
              >
                Register Organization
              </button>

              <p className="text-center mt-[25px] text-brand-dark text-base">
                Already have an account?{' '}
                <Link to="/login" className="text-brand-brown font-semibold hover:underline">
                  Login
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[2000] px-5">
          <div className="bg-white p-8 md:p-10 rounded-[20px] text-center w-full max-w-[450px] shadow-2xl animate-[fadeIn_0.3s_ease-out]">
            <i className="fa-solid fa-circle-check text-[5rem] text-green-600 mb-5"></i>
            <h2 className="text-2xl font-bold text-brand-dark mb-3">Registration Successful!</h2>
            <p className="text-gray-600 mb-6 text-sm md:text-base">
              Your registration has been completed successfully.
            </p>
            <button
              onClick={handleModalClose}
              className="bg-brand-dark text-white px-8 py-3 rounded-[10px] font-semibold transition-colors duration-300 hover:bg-brand-brown cursor-pointer text-base"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;
