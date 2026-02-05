
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { FiLogOut } from 'react-icons/fi';

export default function Logout() {
    const navigate = useNavigate();
    
    const handleLogout = () => {
        localStorage.removeItem('token');
        toast.success('You have been logged out');
        
        setTimeout(() => {
            navigate("/login");
        }, 1000);
    };

    return (
        <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-neutral-700 hover:bg-red-50 hover:text-red-600 transition-colors text-left"
        >
            <FiLogOut size={16} />
            <span className="text-sm font-medium">Logout</span>
        </button>
    );
}
