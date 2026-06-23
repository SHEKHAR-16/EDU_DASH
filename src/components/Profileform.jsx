import { Email } from '@mui/icons-material';
import React, { useState } from 'react';
 import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper 
} from '@mui/material';   
   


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
    setProfileList([...profileList, formData]);
    setFormData({ firstName: '', lastName: '', email: '', mobile: '', bio: '' });
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Introduction Form</h2>
      
      <form className="space-y-6">
        
        {/* ROW 1: First & Last Name */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
            <input 
              type="text" 
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your first name"
              
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
            <input 
              type="text" 
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your last name"
            />
          </div>
        </div>

        {/* ROW 2: Email & Mobile Number */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your email"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
            <input 
              type="tel" 
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your mobile number"
            />
          </div>
        </div>

        {/* Bio Text Area */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">A little about yourself</label>
          <textarea 
            rows="4" 
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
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

      {profileList.length > 0 && (
        <div className="bg-white p-8 rounded-lg shadow-md mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Saved Profiles</h2>
          
          {/* 2. Using MUI Components instead of standard HTML tags */}
          <TableContainer component={Paper} elevation={0} variant="outlined">
            <Table sx={{ minWidth: 650 }} aria-label="profiles table">
              
              <TableHead sx={{ backgroundColor: '#f9fafb' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Mobile</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Bio</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {profileList.map((profile, index) => (
                  <TableRow
                    key={index}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { backgroundColor: '#f3f4f6' } }}
                  >
                    <TableCell component="th" scope="row">
                      {profile.firstName} {profile.lastName}
                    </TableCell>
                    <TableCell>{profile.email}</TableCell>
                    <TableCell>{profile.mobile}</TableCell>
                    {/* Truncating the bio so a long paragraph doesn't break the table layout */}
                    <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {profile.bio}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>

            </Table>
          </TableContainer>
        </div>
      )}
    </div>
  );
}

export default ProfileForm;

















