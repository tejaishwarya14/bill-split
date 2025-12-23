import { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Users, Receipt, Trash2, ArrowUpRight } from 'lucide-react';

export default function FriendDetailPopup({ friendName, onClose, onFriendRemoved }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get(`/api/users/friend-details/${friendName}`);
        setDetails(res.data);
      } catch (err) {
        console.error('Failed to fetch friend details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [friendName]);

  const handleRemoveFriend = async () => {
    if (!window.confirm(`Remove ${friendName} from your friends list?`)) return;
    try {
      await axios.delete('/api/users/remove-friend', { data: { name: friendName } });
      onFriendRemoved(friendName);
      onClose();
    } catch (err) {
      alert('Failed to remove friend');
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[110] p-4">
        <div className="bg-white border-4 border-black rounded-[45px] w-full max-w-lg p-12 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
          <div className="text-center font-black text-2xl animate-pulse">LOADING...</div>
        </div>
      </div>
    );
  }

  const balanceText = details.balance === 0 
    ? 'SETTLED UP!' 
    : details.balance > 0 
      ? `${friendName} OWES YOU ₹${Math.abs(details.balance).toFixed(2)}`
      : `YOU OWE ${friendName} ₹${Math.abs(details.balance).toFixed(2)}`;

  const balanceStyle = details.balance === 0 
    ? 'bg-[#B9FF66] text-black' 
    : details.balance > 0 
      ? 'bg-black text-white shadow-[4px_4px_0px_0px_rgba(185,255,102,1)]'
      : 'bg-white text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]';

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[110] p-4">
      <div className="bg-white border-4 border-black rounded-[45px] w-full max-w-lg max-h-[90vh] overflow-hidden shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] animate-in zoom-in duration-200 flex flex-col">
        
        {/* Header Section */}
        <div className="p-8 border-b-4 border-black bg-[#F3F3F3]">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-4">
              <div 
                className="w-16 h-16 border-2 border-black bg-[#B9FF66] flex items-center justify-center text-3xl font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                style={{ borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%' }}
              >
                {friendName[0].toUpperCase()}
              </div>
              <h2 className="text-3xl font-black tracking-tighter uppercase">{friendName}</h2>
            </div>
            <button 
              onClick={onClose} 
              className="border-2 border-black p-2 rounded-xl hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-px active:shadow-none"
            >
              <X size={24} />
            </button>
          </div>

          {/* Balance Bar */}
          <div className={`${balanceStyle} px-6 py-4 rounded-2xl text-center font-black text-lg border-2 border-black uppercase tracking-tight`}>
            {balanceText}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-8 space-y-8 overflow-y-auto bg-white">
          
          {/* Shared Groups */}
          <div>
            <div className="inline-block bg-[#B9FF66] border-2 border-black px-3 py-1 rounded-lg mb-4">
              <h3 className="text-xs font-black uppercase flex items-center gap-2">
                <Users size={14} /> Shared Groups
              </h3>
            </div>
            {details.sharedGroups.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {details.sharedGroups.map((group, idx) => (
                  <span key={idx} className="bg-white border-2 border-black px-3 py-1 rounded-lg font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {group}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 font-medium italic">No shared groups yet</p>
            )}
          </div>

          {/* Transaction History */}
          <div>
            <div className="inline-block bg-black text-white border-2 border-black px-3 py-1 rounded-lg mb-4">
              <h3 className="text-xs font-black uppercase flex items-center gap-2">
                <Receipt size={14} /> History
              </h3>
            </div>
            {details.expenses.length > 0 ? (
              <div className="space-y-4">
                {details.expenses.map((exp) => (
                  <div key={exp._id} className="bg-[#F3F3F3] border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-white transition-colors group">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-black text-lg uppercase tracking-tight">{exp.description}</h4>
                        <div className="flex items-center gap-2 mt-1">
                           <span className="text-xs font-bold bg-[#B9FF66] px-2 py-0.5 rounded border border-black">{exp.groupId?.name || 'PRIVATE'}</span>
                           <span className="text-xs font-medium text-gray-500">Paid by {exp.paidBy}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-black italic">₹{exp.amount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 font-medium italic">No transaction history found</p>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t-4 border-black bg-white">
          <button 
            onClick={handleRemoveFriend}
            className="w-full bg-white text-red-600 border-2 border-black py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_rgba(239,68,68,1)] hover:bg-red-600 hover:text-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-y-1 active:shadow-none"
          >
            <Trash2 size={20} /> Remove Friend
          </button>
        </div>
      </div>
    </div>
  );
}