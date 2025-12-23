import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Camera } from 'lucide-react';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    
    const formData = new FormData();
    formData.append('profilePicture', file);
    formData.append('username', user.username);

    try {
      const res = await axios.put('/api/users/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUser(res.data);
      alert('Profile Updated Successfully!');
    } catch (err) {
      alert('Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md text-center border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">Edit Profile</h1>
        
        <div className="relative w-32 h-32 mx-auto mb-6 group">
          <img 
            src={user?.profilePicture ? `/uploads/${user.profilePicture}` : "https://via.placeholder.com/150"} 
            className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
          />
          <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
             <Camera className="text-white" />
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-1">{user?.username}</h2>
        <p className="text-gray-500 mb-8">{user?.email}</p>

        <form onSubmit={handleUpload} className="space-y-4">
          <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-indigo-500 transition bg-gray-50">
            <input type="file" onChange={e => setFile(e.target.files[0])} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"/>
            <div className="text-sm text-gray-500">
              {file ? file.name : "Click to select new photo"}
            </div>
          </div>
          
          <button disabled={loading} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition disabled:opacity-50">
            {loading ? "Uploading..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}