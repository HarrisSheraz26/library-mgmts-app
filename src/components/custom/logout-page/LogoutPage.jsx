
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '@/utils/supbase';

const LogoutPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmStep, setConfirmStep] = useState(1);

  const handleLogout = async () => {
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signOut();
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md text-center">
        {confirmStep === 1 ? (
          <>
            <h2 className="text-2xl font-bold mb-4">Are you sure you want to log out?</h2>
            {error && <div className="text-red-600 mb-2">{error}</div>}
            <div className="flex gap-4 justify-center mt-4">
              <button
                className="bg-red-600 text-white px-6 py-2 rounded font-semibold hover:bg-red-700"
                onClick={() => setConfirmStep(2)}
                disabled={loading}
              >
                Yes
              </button>
              <button
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded font-semibold hover:bg-gray-400"
                onClick={() => navigate(-1)}
                disabled={loading}
              >
                No
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-4">Are you really sure you want to log out?</h2>
            <div className="flex gap-4 justify-center mt-4">
              <button
                className="bg-red-600 text-white px-6 py-2 rounded font-semibold hover:bg-red-700"
                onClick={handleLogout}
                disabled={loading}
              >
                Yes
              </button>
              <button
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded font-semibold hover:bg-gray-400"
                onClick={() => setConfirmStep(1)}
                disabled={loading}
              >
                No
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LogoutPage;
