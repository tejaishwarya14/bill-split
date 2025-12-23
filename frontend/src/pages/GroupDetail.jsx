import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { IndianRupee, User, Receipt, Trash2, PieChart, Plus, ArrowUpRight } from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import ExpenseModal from '../components/ExpenseModal';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function GroupDetail() {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState(null);
  const [currentUserName, setCurrentUserName] = useState('');

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axios.get('/api/auth/me');
        setCurrentUserName(res.data.username);
      } catch (err) {
        console.error('Failed to fetch current user:', err);
      }
    };
    fetchCurrentUser();
  }, []);

  const fetchDetails = useCallback(async () => {
    try {
      const res = await axios.get(`/api/groups/${id}`);
      setGroup(res.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching group:", err);
      setError("Could not load group details.");
    }
  }, [id]);

  useEffect(() => { 
    fetchDetails(); 
  }, [fetchDetails]);

  const deleteExpense = async (expenseId) => {
    if (!window.confirm("Delete this expense?")) return;
    try {
      await axios.delete(`/api/expenses/${expenseId}`);
      fetchDetails();
    } catch (err) { 
      console.error("Failed to delete expense:", err);
      alert("Failed to delete expense"); 
    }
  };

  if (error) return <div className="p-10 text-center font-bold text-red-500 uppercase tracking-widest border-4 border-black m-10 rounded-[45px]">Error: {error}</div>;
  if (!group || !currentUserName) return <div className="p-10 text-center font-black text-2xl animate-pulse flex items-center justify-center min-h-screen uppercase">Loading group data...</div>;

  // Chart configuration with Neo-Brutalist colors
  const categoryColors = {
    'Food': '#B9FF66', // Lime Green
    'Travel': '#191A23', // Black
    'Utilities': '#FFFFFF', // White
    'Entertainment': '#B9FF66',
    'Other': '#F3F3F3'
  };

  const chartData = {
    labels: group.expenses?.length > 0 ? group.expenses.map(e => e.description) : ['No Data'],
    datasets: [{
      data: group.expenses?.length > 0 ? group.expenses.map(e => e.amount) : [1],
      backgroundColor: group.expenses?.length > 0 
        ? group.expenses.map(e => categoryColors[e.category] || '#B9FF66')
        : ['#F3F3F3'],
      borderColor: '#000000',
      borderWidth: 2,
    }]
  };

  const chartOptions = {
    cutout: '70%',
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          padding: 20,
          font: { size: 12, weight: '900' },
          color: '#000000',
          usePointStyle: true,
          pointStyle: 'rectRounded'
        }
      },
      tooltip: {
        backgroundColor: '#000000',
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 14 },
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context) => ` ₹${context.parsed}`
        }
      }
    }
  };

  const totalAmount = group.expenses?.reduce((acc, curr) => acc + curr.amount, 0) || 0;

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-12">
      
      {/* HEADER - Styled like the main Positivus banners */}
      <div className="bg-[#F3F3F3] border-4 border-black rounded-[45px] p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <div className="inline-block bg-[#B9FF66] border-2 border-black px-4 py-1 rounded-lg mb-4">
             <h1 className="text-4xl font-black tracking-tighter uppercase">{group.name}</h1>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {group.members?.map((m, i) => (
              <span key={i} className="text-xs bg-black text-white px-4 py-1.5 rounded-xl font-black uppercase border border-black shadow-[2px_2px_0px_0px_rgba(185,255,102,1)]">
                {m}
              </span>
            ))}
          </div>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-black text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-[#B9FF66] hover:text-black transition-all border-2 border-black shadow-[6px_6px_0px_0px_rgba(185,255,102,1)] flex items-center gap-3 active:translate-y-1 active:shadow-none uppercase tracking-widest"
        >
          <Plus size={24} strokeWidth={3} /> Add Expense
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT: EXPENSES */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-block bg-white border-2 border-black px-4 py-1 rounded-lg">
            <h2 className="text-xl font-black flex items-center gap-2 uppercase">
              <Receipt size={22} /> Transaction History
            </h2>
          </div>

          <div className="space-y-6">
            {!group.expenses || group.expenses.length === 0 ? (
              <div className="bg-white rounded-[45px] py-24 text-center border-4 border-dashed border-black text-black font-black uppercase text-xl">
                No bills split yet.
              </div>
            ) : (
              group.expenses.map((exp) => (
                <div key={exp._id} className="bg-white border-4 border-black rounded-[40px] p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(185,255,102,1)] transition-all group">
                  
                  {/* Expense Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-3xl font-black uppercase tracking-tighter mb-2 underline decoration-4 decoration-[#B9FF66] underline-offset-4">
                        {exp.description}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="bg-black text-white text-[10px] font-black px-2 py-1 rounded border border-black uppercase">
                          Paid by {exp.paidBy || 'Unknown'}
                        </span>
                        <span className="text-2xl font-black italic">
                          ₹{exp.amount.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteExpense(exp._id)} 
                      className="p-3 border-2 border-black rounded-xl hover:bg-red-500 hover:text-white transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-px"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  {/* Split Details - Card within card look */}
                  <div className="bg-[#F3F3F3] border-2 border-black rounded-2xl p-6">
                    <p className="text-[10px] font-black text-black uppercase tracking-[0.2em] mb-4">
                      Split Distribution:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {exp.participants?.map((p, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-white border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                          <span className="font-black text-sm uppercase">{p.user}</span>
                          <span className="font-bold text-[#191A23] bg-[#B9FF66] px-2 rounded border border-black text-xs">
                            ₹{(p.amount || 0).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT: CHART */}
        <div className="lg:col-span-5 sticky top-8">
          <div className="bg-white p-10 rounded-[45px] border-4 border-black shadow-[12px_12px_0px_0px_rgba(185,255,102,1)] space-y-8">
            <div className="inline-block bg-[#B9FF66] border-2 border-black px-4 py-1 rounded-lg">
              <h2 className="text-xl font-black flex items-center gap-2 uppercase">
                <PieChart size={22} /> Analytics
              </h2>
            </div>
            
            <div className="relative pt-4">
              <Doughnut data={chartData} options={chartOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-[-40px]">
                <span className="text-[10px] font-black text-black uppercase tracking-widest">Grand Total</span>
                <span className="text-4xl font-black text-black drop-shadow-[2px_2px_0px_#B9FF66]">₹{Math.floor(totalAmount)}</span>
              </div>
            </div>

            <div className="border-t-4 border-black pt-6">
               <div className="flex justify-between items-center bg-[#F3F3F3] p-4 border-2 border-black rounded-2xl">
                  <span className="font-black uppercase text-sm italic">Status</span>
                  <span className="font-black bg-[#B9FF66] px-3 py-1 border-2 border-black rounded-lg text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    Active Split
                  </span>
               </div>
            </div>
          </div>
        </div>

      </div>

      {showModal && (
        <ExpenseModal 
          groupId={id} 
          members={group.members} 
          currentUserName={currentUserName}
          onClose={() => setShowModal(false)} 
          onRefresh={fetchDetails} 
        />
      )}
    </div>
  );
}