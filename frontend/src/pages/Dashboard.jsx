import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import UserDashboard from '../components/UserDashboard';
import AdminDashboard from '../components/AdminDashboard';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  const isAdminView = user.role === 'admin' || user.role === 'instructor';

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">
            {isAdminView ? 'Admin Dashboard' : 'My Dashboard'}
          </h1>
          <p className="text-gray-400">
            Welcome back, <span className="text-accent-pink font-semibold">{user.name}</span>!
          </p>
        </motion.div>

        {isAdminView ? <AdminDashboard /> : <UserDashboard />}
      </div>
    </div>
  );
};

export default Dashboard;
