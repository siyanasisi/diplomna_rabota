import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    const result = await login(email, password);
    // If successful, navigate to dashboard
    if (!(result as any)?.error) {
      setTimeout(() => navigate('/'), 1500);
    }
    return result;
  };

  return (
    <AuthForm
      title="Log In"
      onSubmit={handleLogin}
      submitButtonText="Sign In"
      footerLink={
        <>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </>
      }
    />
  );
}
