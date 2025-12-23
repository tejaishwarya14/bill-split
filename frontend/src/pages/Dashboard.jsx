import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Search, UserPlus, Users, Plus, Sparkles, ArrowUpRight } from 'lucide-react';
import FriendModal from '../components/FriendModal';
import GroupModal from '../components/GroupModal';
import FriendDetailPopup from '../components/FriendDetailPopup';

export default function Dashboard() {
  const [friends, setFriends] = useState([]);
  const [groups, setGroups] = useState([]);
  const [friendSearchQuery, setFriendSearchQuery] = useState('');
  const [isFriendModalOpen, setIsFriendModalOpen] = useState(false);
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  useEffect(() => { fetchFriends(); fetchGroups(); }, []);

  const fetchFriends = () => axios.get('/api/users/friends').then(res => setFriends(res.data));
  const fetchGroups = () => axios.get('/api/groups').then(res => setGroups(res.data));

  const filteredFriends = friends.filter(name => name.toLowerCase().includes(friendSearchQuery.toLowerCase()));

  const handleFriendRemoved = (friendName) => {
    setFriends(prev => prev.filter(f => f !== friendName));
  };

  const getGroupTotal = (group) => {
    return group.expenses?.reduce((sum, expId) => sum, 0) || 0;
  };

  return (
    <div className="min-h-screen bg-white text-[#191A23] font-sans">
      <div className="max-w-7xl mx-auto p-8 space-y-16">
        
        {/* Hero Header - Styled like the "Services" tag in sample */}
        <div className="flex flex-col md:flex-row items-center gap-8 pt-8">
          <div className="inline-block bg-[#B9FF66] border-2 border-black px-4 py-1 rounded-lg">
            <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
          </div>
          <p className="max-w-md text-lg font-medium leading-relaxed">
            Manage your friends and groups effortlessly with our high-contrast tracking system.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* FRIENDS SECTION - Styled like the high-contrast Service Cards */}
          <div className="lg:col-span-5">
            <div className="bg-[#F3F3F3] border-2 border-black rounded-[45px] shadow-[0px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[650px] overflow-hidden">
              
              {/* Header */}
              <div className="p-8 border-b-2 border-black">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-bold text-2xl flex items-center gap-2">
                    Friends
                  </h2>
                  <span className="bg-[#B9FF66] border border-black px-3 py-1 rounded-lg text-sm font-bold">
                    {friends.length} Total
                  </span>
                </div>
                <div className="relative">
                  <Search className="absolute left-4 top-3.5 text-black" size={20} />
                  <input 
                    className="w-full pl-12 pr-4 py-3 border-2 border-black rounded-xl bg-white outline-none focus:bg-[#B9FF66] transition-colors placeholder:text-gray-500" 
                    placeholder="Search friends..." 
                    value={friendSearchQuery} 
                    onChange={e => setFriendSearchQuery(e.target.value)} 
                  />
                </div>
              </div>

              {/* Friends List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {filteredFriends.length === 0 && friends.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <UserPlus className="mb-4" size={48} />
                    <h3 className="font-bold text-xl mb-2">No friends yet</h3>
                    <button 
                      onClick={() => setIsFriendModalOpen(true)}
                      className="mt-4 bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-[#B9FF66] hover:text-black transition-colors border-2 border-black"
                    >
                      Add Your First Friend
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredFriends.map((name, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedFriend(name)}
                        className="w-full flex items-center justify-between p-5 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-[#B9FF66] transition-all group active:translate-y-1 active:shadow-none"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 border-2 border-black rounded-lg bg-[#B9FF66] flex items-center justify-center font-bold text-xl uppercase">
                            {name[0]}
                          </div>
                          <span className="font-bold text-lg">{name}</span>
                        </div>
                        <div className="bg-black text-[#B9FF66] p-1 rounded-full group-hover:bg-white group-hover:text-black border border-black transition-colors">
                            <ArrowUpRight size={20} />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Friend Button Container */}
              <div className="p-6 border-t-2 border-black bg-white">
                <button 
                  onClick={() => setIsFriendModalOpen(true)} 
                  className="w-full bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#B9FF66] hover:text-black transition-all border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none"
                >
                  <UserPlus size={20} /> Add Friend
                </button>
              </div>
            </div>
          </div>

          {/* GROUPS SECTION */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Groups Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="inline-block bg-[#B9FF66] border-2 border-black px-4 py-1 rounded-lg">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  My Groups
                </h2>
              </div>
              <button 
                onClick={() => setIsGroupModalOpen(true)} 
                className="bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-[#B9FF66] hover:text-black transition-all active:translate-y-1 active:shadow-none"
              >
                <Plus size={20} /> New Group
              </button>
            </div>

            {/* Groups Grid */}
            {groups.length === 0 ? (
              <div className="bg-white border-2 border-black rounded-[45px] p-12 text-center shadow-[8px_8px_0px_0px_rgba(185,255,102,1)]">
                <Users className="mx-auto mb-6" size={64} />
                <h3 className="font-bold text-2xl mb-3">No groups yet</h3>
                <p className="mb-8 font-medium">Create your first group to start tracking shared expenses.</p>
                <button 
                  onClick={() => setIsGroupModalOpen(true)}
                  className="bg-[#B9FF66] text-black px-8 py-4 rounded-xl font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all"
                >
                  Create Your First Group
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-8">
                {groups.map(g => {
                  const totalExpenses = g.expenses?.length || 0;
                  const memberAvatars = g.members?.slice(0, 3) || [];
                  const remainingMembers = (g.members?.length || 0) - 3;

                  return (
                    <Link 
                      key={g._id} 
                      to={`/group/${g._id}`} 
                      className="bg-white p-8 rounded-[45px] border-2 border-black shadow-[0px_5px_0px_0px_rgba(0,0,0,1)] hover:bg-[#B9FF66] transition-all group relative overflow-hidden active:translate-y-1 active:shadow-none"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="bg-black text-[#B9FF66] p-3 rounded-2xl border-2 border-black">
                          <Users size={32} />
                        </div>
                        <div className="bg-white border-2 border-black p-2 rounded-full group-hover:bg-black group-hover:text-white transition-colors">
                           <ArrowUpRight size={24} />
                        </div>
                      </div>

                      <h3 className="font-bold text-2xl mb-4 underline decoration-2 underline-offset-4">
                        {g.name}
                      </h3>

                      <div className="flex items-center justify-between mb-6">
                        <span className="font-bold text-sm bg-black text-white px-3 py-1 rounded-lg">
                          {totalExpenses} {totalExpenses === 1 ? 'EXPENSE' : 'EXPENSES'}
                        </span>
                      </div>

                      {/* Member Avatars - Organic Shapes like Team section */}
                      <div className="flex items-center">
                        {memberAvatars.map((member, idx) => (
                          <div 
                            key={idx}
                            className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            style={{ 
                              marginLeft: idx > 0 ? '-10px' : '0', 
                              zIndex: memberAvatars.length - idx,
                              borderRadius: idx % 2 === 0 ? '30% 70% 70% 30% / 30% 30% 70% 70%' : '70% 30% 30% 70% / 70% 70% 30% 30%'
                            }}
                          >
                            {typeof member === 'string' ? member[0] : member.username?.[0] || '?'}
                          </div>
                        ))}
                        {remainingMembers > 0 && (
                          <div 
                            className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold border-2 border-black"
                            style={{ marginLeft: '-10px', zIndex: 0 }}
                          >
                            +{remainingMembers}
                          </div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Modals remain functionally the same */}
      {isFriendModalOpen && (
        <FriendModal 
          onClose={() => setIsFriendModalOpen(false)} 
          onFriendAdded={setFriends} 
        />
      )}
      
      {isGroupModalOpen && (
        <GroupModal 
          friends={friends} 
          onClose={() => setIsGroupModalOpen(false)} 
          onGroupCreated={fetchGroups} 
        />
      )}

      {selectedFriend && (
        <FriendDetailPopup 
          friendName={selectedFriend}
          onClose={() => setSelectedFriend(null)}
          onFriendRemoved={handleFriendRemoved}
        />
      )}
    </div>
  );
}