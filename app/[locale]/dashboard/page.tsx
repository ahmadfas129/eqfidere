'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaUser, FaCreditCard, FaChartLine, FaCog, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

interface Subscription {
  id: string;
  plan: string;
  status: string;
  currentPeriodEnd: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchSubscription();
    }
  }, [status, router]);

  const fetchSubscription = async () => {
    try {
      const response = await fetch('/api/user/subscription');
      if (response.ok) {
        const data = await response.json();
        setSubscription(data.subscription);
      }
    } catch (error) {
      console.error('Error fetching subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-primary">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="py-12 bg-light min-h-screen">
      <div className="container-custom">
        <h1 className="text-4xl font-bold mb-8 text-primary">
          Welcome, {session.user.name}!
        </h1>

        {/* Account Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center mb-4">
              <FaUser className="text-3xl text-primary mr-3" />
              <h3 className="text-xl font-semibold">Account Status</h3>
            </div>
            <p className="text-gray-600">Active Member</p>
            <p className="text-sm text-gray-500 mt-2">
              Member since: {new Date().toLocaleDateString()}
            </p>
          </div>

          <div className="card">
            <div className="flex items-center mb-4">
              <FaCreditCard className="text-3xl text-accent mr-3" />
              <h3 className="text-xl font-semibold">Subscription</h3>
            </div>
            {subscription ? (
              <>
                <p className="text-gray-600 capitalize">{subscription.plan} Plan</p>
                <div className="flex items-center mt-2">
                  {subscription.status === 'active' ? (
                    <>
                      <FaCheckCircle className="text-green-500 mr-2" />
                      <span className="text-green-600">Active</span>
                    </>
                  ) : (
                    <>
                      <FaTimesCircle className="text-red-500 mr-2" />
                      <span className="text-red-600">Inactive</span>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <p className="text-gray-600">No active subscription</p>
                <button
                  onClick={() => router.push('/pricing')}
                  className="mt-3 text-primary font-semibold hover:text-accent"
                >
                  View Plans →
                </button>
              </>
            )}
          </div>

          <div className="card">
            <div className="flex items-center mb-4">
              <FaChartLine className="text-3xl text-highlight mr-3" />
              <h3 className="text-xl font-semibold">Market Access</h3>
            </div>
            <p className="text-gray-600">
              {subscription ? 'Full Access' : 'Limited Access'}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              {subscription 
                ? 'Access to all market data and analytics'
                : 'Subscribe to unlock premium features'
              }
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-6 text-primary">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button
              onClick={() => router.push('/markets')}
              className="bg-primary text-white px-6 py-4 rounded-md hover:bg-opacity-90 transition"
            >
              View Markets
            </button>
            <button
              onClick={() => router.push('/analytics')}
              className="bg-accent text-white px-6 py-4 rounded-md hover:bg-opacity-90 transition"
            >
              Analytics Dashboard
            </button>
            <button
              onClick={() => router.push('/insights')}
              className="bg-highlight text-white px-6 py-4 rounded-md hover:bg-opacity-90 transition"
            >
              Market Insights
            </button>
            <button
              onClick={() => router.push('/pricing')}
              className="bg-secondary text-white px-6 py-4 rounded-md hover:bg-opacity-90 transition"
            >
              Upgrade Plan
            </button>
          </div>
        </div>

        {/* Subscription Details */}
        {subscription && (
          <div className="card">
            <h2 className="text-2xl font-bold mb-6 text-primary">Subscription Details</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <span className="font-semibold">Plan:</span>
                <span className="capitalize">{subscription.plan} Plan</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3">
                <span className="font-semibold">Status:</span>
                <span className={subscription.status === 'active' ? 'text-green-600' : 'text-red-600'}>
                  {subscription.status}
                </span>
              </div>
              <div className="flex justify-between items-center border-b pb-3">
                <span className="font-semibold">Next Billing Date:</span>
                <span>{new Date(subscription.currentPeriodEnd).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Account Settings */}
        <div className="card mt-8">
          <div className="flex items-center mb-6">
            <FaCog className="text-3xl text-primary mr-3" />
            <h2 className="text-2xl font-bold text-primary">Account Settings</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <p className="font-semibold">Email Address</p>
                <p className="text-gray-600">{session.user.email}</p>
              </div>
              <button className="text-primary hover:text-accent">Edit</button>
            </div>
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <p className="font-semibold">Password</p>
                <p className="text-gray-600">••••••••</p>
              </div>
              <button className="text-primary hover:text-accent">Change</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
