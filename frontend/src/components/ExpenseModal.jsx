import { useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

export default function ExpenseModal({ groupId, members, onClose, onRefresh, currentUserName }) {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [splitType, setSplitType] = useState('equal');
  const [paidBy, setPaidBy] = useState(currentUserName || '');
  
  const [selectedMembers, setSelectedMembers] = useState(members || []);
  const [splitValues, setSplitValues] = useState({});

  // Create list of all possible payers (current user + group members)
  const allPayers = [currentUserName, ...members].filter(Boolean);

  const toggleMember = (name) => {
    setSelectedMembers(prev => 
      prev.includes(name) ? prev.filter(m => m !== name) : [...prev, name]
    );
  };

  const handleSplitChange = (name, val) => {
    setSplitValues({ ...splitValues, [name]: parseFloat(val) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedMembers.length === 0) return alert("Select at least one person");
    if (!paidBy) return alert("Select who paid");

    const participants = selectedMembers.map(name => {
      let data = { user: name };
      if (splitType === 'equal') {
        data.amount = parseFloat((parseFloat(amount) / selectedMembers.length).toFixed(2));
      } else if (splitType === 'percentage') {
        data.percentage = splitValues[name] || 0;
      } else if (splitType === 'exact') {
        data.amount = splitValues[name] || 0;
      }
      return data;
    });

    try {
      await axios.post('/api/expenses', {
        groupId,
        description: desc,
        amount: parseFloat(amount),
        category,
        splitType,
        paidBy,
        participants
      });
      onRefresh();
      onClose();
    } catch (err) {
      console.error(err);
      alert('Error adding expense. Check that the splits equal the total amount.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-800">Add Expense</h2>
          <button onClick={onClose}><X className="text-gray-500 hover:text-red-500" /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input 
              className="w-full border p-2 rounded-lg mt-1 focus:ring-2 focus:ring-indigo-500 outline-none" 
              placeholder="e.g. Dinner at Mario's" 
              value={desc} 
              onChange={e => setDesc(e.target.value)} 
              required 
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Amount (₹)</label>
              <input 
                className="w-full border p-2 rounded-lg mt-1 outline-none focus:ring-2 focus:ring-indigo-500" 
                type="number" 
                step="0.01"
                placeholder="0.00" 
                value={amount} 
                onChange={e => setAmount(e.target.value)} 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <select 
                className="w-full border p-2 rounded-lg mt-1 bg-white outline-none focus:ring-2 focus:ring-indigo-500" 
                value={category} 
                onChange={e => setCategory(e.target.value)}
              >
                <option>Food</option>
                <option>Travel</option>
                <option>Utilities</option>
                <option>Entertainment</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Paid By</label>
            <select 
              className="w-full border p-2 rounded-lg mt-1 bg-white outline-none focus:ring-2 focus:ring-indigo-500" 
              value={paidBy} 
              onChange={e => setPaidBy(e.target.value)}
              required
            >
              <option value="">Select who paid</option>
              {allPayers.map((name, idx) => (
                <option key={idx} value={name}>{name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Split Method</label>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {['equal', 'percentage', 'exact'].map(type => (
                <button 
                  type="button" 
                  key={type} 
                  onClick={() => setSplitType(type)}
                  className={`flex-1 py-2 rounded-md capitalize text-sm font-medium transition ${
                    splitType === type ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 max-h-48 overflow-y-auto p-2 border rounded-lg bg-gray-50">
            <p className="text-xs font-bold text-gray-500 uppercase">Split with:</p>
            {allPayers.map((name, index) => (
              <div key={index} className="flex items-center justify-between">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                    checked={selectedMembers.includes(name)}
                    onChange={() => toggleMember(name)}
                  />
                  <span className="text-sm font-medium text-gray-700">{name}</span>
                </label>
                
                {selectedMembers.includes(name) && splitType !== 'equal' && (
                  <input 
                    type="number" 
                    step="0.01"
                    placeholder={splitType === 'percentage' ? '%' : '₹'}
                    className="w-20 border p-1 rounded text-sm text-right outline-none focus:ring-1 focus:ring-indigo-500"
                    onChange={(e) => handleSplitChange(name, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 active:scale-95">
            Save Expense
          </button>
        </form>
      </div>
    </div>
  );
}