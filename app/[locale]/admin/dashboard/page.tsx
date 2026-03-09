'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaUsers, FaCreditCard, FaChartBar, FaTrash } from 'react-icons/fa';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

interface Stats {
  totalUsers: number;
  totalSubscriptions: number;
  totalRevenue: number;
  activeSubscriptions: number;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      if (session?.user?.role !== 'admin') {
        router.push('/dashboard');
      } else {
        fetchData();
      }
    }
  }, [status, session, router]);

  const fetchData = async () => {
    try {
      const [usersResponse, statsResponse] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/stats'),
      ]);

      if (usersResponse.ok) {
        const usersData = await usersResponse.json();
        setUsers(usersData.users);
      }

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData);
      }
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setUsers(users.filter(user => user.id !== userId));
      } else {
        alert('Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Error deleting user');
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-primary">Loading...</div>
      </div>
    );
  }

  if (!session || session.user.role !== 'admin') {
    return null;
  }

  return (
    <div className="py-12 bg-light min-h-screen">
      <div className="container-custom">
        <h1 className="text-4xl font-bold mb-8 text-primary">
          Admin Dashboard
        </h1>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center mb-4">
                <FaUsers className="text-3xl text-primary mr-3" />
                <h3 className="text-xl font-semibold">Total Users</h3>
              </div>
              <p className="text-4xl font-bold text-primary">{stats.totalUsers}</p>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <FaCreditCard className="text-3xl text-accent mr-3" />
                <h3 className="text-xl font-semibold">Active Subscriptions</h3>
              </div>
              <p className="text-4xl font-bold text-accent">{stats.activeSubscriptions}</p>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <FaChartBar className="text-3xl text-highlight mr-3" />
                <h3 className="text-xl font-semibold">Total Revenue</h3>
              </div>
              <p className="text-4xl font-bold text-highlight">
                ${stats.totalRevenue.toFixed(2)}
              </p>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <FaCreditCard className="text-3xl text-secondary mr-3" />
                <h3 className="text-xl font-semibold">All Subscriptions</h3>
              </div>
              <p className="text-4xl font-bold text-secondary">{stats.totalSubscriptions}</p>
            </div>
          </div>
        )}

        {/* Users Table */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-6 text-primary">
            Registered Users
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-light">
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Role</th>
                  <th className="px-4 py-3 text-left">Registered</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{user.name}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          user.role === 'admin'
                            ? 'bg-accent text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {user.role !== 'admin' && (
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="text-red-600 hover:text-red-800 transition"
                        >
                          <FaTrash />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card mt-8">
          <h2 className="text-2xl font-bold mb-6 text-primary">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-primary text-white px-6 py-4 rounded-md hover:bg-opacity-90 transition">
              View All Subscriptions
            </button>
            <button className="bg-accent text-white px-6 py-4 rounded-md hover:bg-opacity-90 transition">
              Export User Data
            </button>
            <button className="bg-secondary text-white px-6 py-4 rounded-md hover:bg-opacity-90 transition">
              Platform Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
