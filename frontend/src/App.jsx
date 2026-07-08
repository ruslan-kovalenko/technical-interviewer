import { GoogleLogin } from '@react-oauth/google';
import { useMutation } from '@tanstack/react-query';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

function App() {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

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
  });

  return (
    <main className="app">
      <h1>Tech Interviewer AI</h1>
      <p className="subtitle">Full-stack starter</p>

      <section className="card auth-card">
        <h2>Sign in</h2>
        {googleClientId ? (
          <GoogleLogin
            onSuccess={registerUser.mutate}
            onError={() => registerUser.mutate(null)}
          />
        ) : (
          <p className="error">Set VITE_GOOGLE_CLIENT_ID in frontend/.env</p>
        )}

        {registerUser.isPending && <p>Signing in...</p>}
        {registerUser.isError && (
          <p className="error">{registerUser.error.message || 'Failed to save user'}</p>
        )}
        {registerUser.isSuccess && (
          <p className="success">
            Signed in as {registerUser.data.name} ({registerUser.data.email})
          </p>
        )}
      </section>
    </main>
  );
}

export default App;
