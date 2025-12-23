import { useState } from 'react';
import axios from 'axios';
import { X, UserPlus } from 'lucide-react';

export default function FriendModal({ onClose, onFriendAdded }) {
  const [newFriendName, setNewFriendName] = useState('');

  const handleAddFriend = async (e) => {
    e.preventDefault();
    if (!newFriendName.trim()) return;
    try {
      const res = await axios.post('/api/users/add-friend', { name: newFriendName });
      onFriendAdded(res.data);
      onClose();
    } catch (err) { alert("Error adding friend"); }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[110] p-4">
      <div className="bg-white border-4 border-black rounded-[45px] w-full max-w-sm p-8 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] animate-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-8">
          <div className="bg-[#B9FF66] border-2 border-black px-3 py-1 rounded-lg">
            <h3 className="font-bold text-xl uppercase tracking-tight">Add Friend</h3>
          </div>
          <button 
            onClick={onClose} 
            className="border-2 border-black p-1 rounded-lg hover:bg-black hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleAddFriend} className="space-y-6">
          <div className="relative">
            <input 
              autoFocus 
              className="w-full border-2 border-black p-4 rounded-2xl bg-white outline-none focus:bg-[#B9FF66] transition-colors font-medium placeholder:text-gray-400" 
              placeholder="Type name..." 
              value={newFriendName} 
              onChange={e => setNewFriendName(e.target.value)} 
            />
          </div>
          <button className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(185,255,102,1)] hover:bg-[#B9FF66] hover:text-black transition-all active:translate-y-1 active:shadow-none">
            <UserPlus size={20} />
            Save to List
          </button>
        </form>
      </div>
    </div>
  );
}