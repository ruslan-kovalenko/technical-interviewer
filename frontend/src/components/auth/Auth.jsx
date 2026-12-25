import { GoogleLogin } from '@react-oauth/google';
import { getGoogleClientId } from '../../config/runtime.js';

function Auth({ onSuccess, onError, isPending, isError, error }) {
  const googleClientId = getGoogleClientId();

  return (
    <>
      {isPending && <p>Signing in...</p>}
      {isError && (
        <p className="error">{error?.message || 'Failed to save user'}</p>
      )}

      {googleClientId ? (
        <GoogleLogin onSuccess={onSuccess} onError={onError} />
      ) : (
        <p className="error">
          Google Sign-In is not configured. Set GOOGLE_CLIENT_ID (or VITE_GOOGLE_CLIENT_ID for
          local dev) in the root .env and redeploy.
        </p>
      )}
    </>
  );
}

export default Auth;
