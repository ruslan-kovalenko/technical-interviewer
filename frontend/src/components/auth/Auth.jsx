import { GoogleLogin } from '@react-oauth/google';

function Auth({ onSuccess, onError, isPending, isError, error }) {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  return (
    <>
      {isPending && <p>Signing in...</p>}
      {isError && (
        <p className="error">{error?.message || 'Failed to save user'}</p>
      )}

      {googleClientId ? (
        <GoogleLogin onSuccess={onSuccess} onError={onError} />
      ) : (
        <p className="error">Set VITE_GOOGLE_CLIENT_ID in frontend/.env</p>
      )}
    </>
  );
}

export default Auth;
