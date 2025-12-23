import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  
  return (
    <nav className="bg-white border-b-4 border-black sticky top-0 z-[100] px-4 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo - Styled like the Positivus Logo area */}
        <Link 
          to="/" 
          className="flex items-center gap-2 group transition-transform active:scale-95"
        >
          <div className="bg-[#B9FF66] border-2 border-black p-1 rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
            <span className="text-2xl">💸</span>
          </div>
          <span className="text-2xl font-black tracking-tighter text-[#191A23]">
            BILL<span className="text-[#B9FF66] drop-shadow-[1px_1px_0px_rgba(0,0,0,1)]">SPLITTER</span>
          </span>
        </Link>

        {user && (
          <div className="flex items-center gap-6">
            {/* Profile Link - Boxed style */}
            <Link 
              to="/profile" 
              className="flex items-center gap-3 bg-white border-2 border-black px-4 py-2 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-[#B9FF66] transition-all active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              <div className="relative">
                <img 
                  src={user.profilePicture ? `/uploads/${user.profilePicture}` : "https://via.placeholder.com/40"} 
                  className="w-8 h-8 object-cover border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  style={{ borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }}
                  alt="Profile"
                />
              </div>
              <span className="font-bold text-[#191A23] hidden sm:inline">{user.username}</span>
            </Link>

            {/* Logout Button - High Contrast Black */}
            <button 
              onClick={logout} 
              className="bg-black text-white border-2 border-black px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(185,255,102,1)] hover:bg-[#B9FF66] hover:text-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-y-[1px] active:shadow-none"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}