import { useState } from 'react';
import axios from 'axios';
import { X, Search, Check, Plus, Users } from 'lucide-react';

export default function GroupModal({ friends, onClose, onGroupCreated }) {
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [groupSearchQuery, setGroupSearchQuery] = useState('');

  const filteredModalFriends = friends.filter(name => 
    name.toLowerCase().includes(groupSearchQuery.toLowerCase())
  );

  const toggleSelectFriend = (name) => {
    setSelectedFriends(prev => 
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    if (!newGroupName || selectedFriends.length === 0) return alert("Select at least one friend");
    try {
      await axios.post('/api/groups', { name: newGroupName, members: selectedFriends });
      onGroupCreated();
      onClose();
    } catch (err) { alert("Failed to create group"); }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[110] p-4">
      <div className="bg-white border-4 border-black rounded-[45px] w-full max-w-md p-8 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] animate-in zoom-in duration-200">
        
        <div className="flex justify-between items-center mb-6">
          <div className="bg-[#B9FF66] border-2 border-black px-3 py-1 rounded-lg">
            <h3 className="font-bold text-lg uppercase">New Group</h3>
          </div>
          <button 
            onClick={onClose} 
            className="border-2 border-black p-1 rounded-lg hover:bg-black hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleCreateGroup} className="space-y-6">
          <input 
            className="w-full border-2 border-black p-4 rounded-2xl bg-white outline-none focus:bg-[#B9FF66] transition-colors font-bold text-lg" 
            placeholder="GROUP NAME" 
            value={newGroupName} 
            onChange={e => setNewGroupName(e.target.value)} 
            required 
          />
          
          <div className="flex flex-wrap gap-2 min-h-[50px] p-3 border-2 border-dashed border-black rounded-2xl bg-gray-50">
            {selectedFriends.length === 0 && (
              <span className="text-gray-400 text-sm font-medium">No friends selected yet...</span>
            )}
            {selectedFriends.map(name => (
              <span key={name} className="bg-black text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-2 border border-black shadow-[2px_2px_0px_0px_rgba(185,255,102,1)]">
                {name} <X size={14} className="cursor-pointer text-[#B9FF66]" onClick={() => toggleSelectFriend(name)} />
              </span>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-black" size={20} />
            <input 
              className="w-full pl-12 pr-4 py-3 border-2 border-black rounded-2xl bg-white outline-none focus:border-[#B9FF66]" 
              placeholder="Search friends..." 
              value={groupSearchQuery} 
              onChange={e => setGroupSearchQuery(e.target.value)} 
            />
            {groupSearchQuery && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-h-48 overflow-y-auto z-[120]">
                {filteredModalFriends.map(name => (
                  <div 
                    key={name} 
                    onClick={() => { toggleSelectFriend(name); setGroupSearchQuery(''); }} 
                    className="p-4 hover:bg-[#B9FF66] cursor-pointer border-b border-gray-100 last:border-none flex justify-between items-center group"
                  >
                    <span className="font-bold">{name}</span>
                    {selectedFriends.includes(name) ? 
                      <Check size={20} className="text-black" /> : 
                      <Plus size={20} className="text-gray-400 group-hover:text-black" />
                    }
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="w-full bg-[#B9FF66] text-black py-4 rounded-2xl font-black text-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all active:translate-y-1 active:shadow-none uppercase tracking-widest">
            Launch Group
          </button>
        </form>
      </div>
    </div>
  );
}