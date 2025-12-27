import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../hooks/useAuth';

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSignup = async (email: string, password: string) => {
    const result = await signup(email, password);
    // If successful, navigate to login/dashboard
    if (!(result as any)?.error) {
      setTimeout(() => navigate('/login'), 2000);
    }
    return result;
  };

  return (
    <AuthForm
      title="Sign Up"
      onSubmit={handleSignup}
      submitButtonText="Create Account"
      footerLink={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
    />
  );
}
