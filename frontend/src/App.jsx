import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import Auth from './components/auth/Auth';
import Competence from './components/competence/Competence';
import Interview from './components/interview/Interview';
import { loadStoredUser, saveStoredUser } from './components/auth/userStorage';

function App() {
  const [user, setUser] = useState(() => loadStoredUser());

  const registerUser = useMutation({
    mutationFn: async (credentialResponse) => {
      if (!credentialResponse?.credential) {
        throw new Error('Google sign-in failed');
      }

      const decoded = jwtDecode(credentialResponse.credential);
      const { data } = await axios.post('/api/google-auth', {
        email: decoded.email,
        name: decoded.name ?? decoded.email,
      });

      return data;
    },
    onSuccess: (data) => {
      saveStoredUser(data);
      setUser(data);
    },
  });

  const { isPending: isUserSyncPending, isError: isUserSyncError } = useQuery({
    queryKey: ['google-auth', user?.email],
    queryFn: async () => {
      const { data } = await axios.post('/api/google-auth', {
        email: user.email,
        name: user.name,
      });
      saveStoredUser(data);
      return data;
    },
    enabled: !!user?.email,
  });

  const { data: startedAssessment, isPending: isAssessmentPending } = useQuery({
    queryKey: ['assessment', user?.email],
    queryFn: async () => {
      const { data } = await axios.get('/api/assessment', {
        params: { email: user.email },
      });
      return data;
    },
    enabled: !!user?.email && !isUserSyncPending && !isUserSyncError,
  });

  return (
    <main className="app">
      <h1>Tech Interviewer</h1>
      <p className="mb-5">
        Log in, select your level of competence and start an AI-driven technical interview!
      </p>

      <section className="card auth-card bg-slate-800 text-left">
        {!user && (
          <Auth
            onSuccess={registerUser.mutate}
            onError={() => registerUser.mutate(null)}
            isPending={registerUser.isPending}
            isError={registerUser.isError}
            error={registerUser.error}
          />
        )}

        {user && (isUserSyncPending || isAssessmentPending) && <p>Loading...</p>}

        {user && isUserSyncError && (
          <p className="text-sm text-red-400">
            Could not restore your session. Please sign in again.
          </p>
        )}

        {user &&
          !isUserSyncPending &&
          !isUserSyncError &&
          !isAssessmentPending &&
          !startedAssessment && (
          <>
            <p className="success mb-3">Hello, {user.name}!</p>
            <Competence email={user.email} />
          </>
        )}

        {user &&
          !isUserSyncPending &&
          !isUserSyncError &&
          !isAssessmentPending &&
          startedAssessment && (
          <Interview assessment={startedAssessment} />
        )}
      </section>
    </main>
  );
}

export default App;
