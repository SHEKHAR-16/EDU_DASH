import React, { useState } from 'react';

function ProfileForm() {
  const [formData, setFormData] = useState({ 
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    bio: ''
  });

  const [profileList, setProfileList] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
   
  const handleSave = () => {
    // Prevent saving empty profiles
    if (!formData.firstName) return; 
    
    setProfileList([...profileList, formData]);
    setFormData({ firstName: '', lastName: '', email: '', mobile: '', bio: '' });
  }

  return (
    // Main container is now black with a subtle dark gray border
    <div className="bg-black p-8 rounded-lg shadow-xl max-w-2xl mx-auto mt-8 border border-gray-800">
      <h2 className="text-2xl font-bold text-white mb-6">Introduction Form</h2>
      
      <form className="space-y-6">
        
        {/* ROW 1: First & Last Name */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-200 mb-1">First Name</label>
            <input 
              type="text" 
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              // Inputs have a white background with black text
              className="w-full bg-white text-black border-none rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your first name"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-200 mb-1">Last Name</label>
            <input 
              type="text" 
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full bg-white text-black border-none rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your last name"
            />
          </div>
        </div>

        {/* ROW 2: Email & Mobile Number */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-200 mb-1">Email</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-white text-black border-none rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your email"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-200 mb-1">Mobile Number</label>
            <input 
              type="tel" 
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full bg-white text-black border-none rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your mobile number"
            />
          </div>
        </div>

        {/* Bio Text Area */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">A little about yourself</label>
          <textarea 
            rows="4" 
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            className="w-full bg-white text-black border-none rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Write your introduction here..."
          ></textarea>
        </div>

        {/* Submit Button */}
        <button 
          type="button" 
          onClick={handleSave}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
        >
          Save Profile
        </button>
      </form>

      {/* Saved Profiles Section - Now built with pure Tailwind to match the black theme */}
      {profileList.length > 0 && (
        <div className="mt-12 pt-8 border-t border-gray-800">
          <h2 className="text-xl font-bold text-white mb-6">Saved Profiles</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="py-4 px-4 font-medium text-gray-400">Name</th>
                  <th className="py-4 px-4 font-medium text-gray-400">Email</th>
                  <th className="py-4 px-4 font-medium text-gray-400">Mobile</th>
                  <th className="py-4 px-4 font-medium text-gray-400">Bio</th>
                </tr>
              </thead>
              <tbody>
                {profileList.map((profile, index) => (
                  <tr 
                    key={index} 
                    className="border-b border-gray-800 hover:bg-gray-900 transition-colors"
                  >
                    <td className="py-4 px-4 text-white font-medium">
                      {profile.firstName} {profile.lastName}
                    </td>
                    <td className="py-4 px-4 text-gray-300">{profile.email}</td>
                    <td className="py-4 px-4 text-gray-300">{profile.mobile}</td>
                    <td className="py-4 px-4 text-gray-300 max-w-[200px] truncate">
                      {profile.bio}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfileForm;