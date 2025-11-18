import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { RootState } from '@/redux/store';
import { confirmAccountRequest } from '@/redux/auth/auth.actions';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ShoppingCart, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

const ConfirmAccount = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const email = searchParams.get('email');
    const token = searchParams.get('token');

    if (email && token) {
      dispatch(confirmAccountRequest(email, token));
      setConfirmed(true);
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    if (confirmed && !loading && !error) {
      toast.success('Account confirmed successfully! Please login.');
      setTimeout(() => navigate('/auth'), 2000);
    }
  }, [confirmed, loading, error, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 py-12 px-4">
      <Card className="w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-8">
          <ShoppingCart className="h-12 w-12 text-primary mb-4" />
          <h1 className="text-2xl font-bold">Account Confirmation</h1>
        </div>

        {loading && (
          <div className="text-center">
            <p className="text-muted-foreground">Confirming your account...</p>
          </div>
        )}

        {!loading && error && (
          <div className="text-center">
            <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={() => navigate('/auth')} variant="outline">
              Back to Login
            </Button>
          </div>
        )}

        {!loading && !error && confirmed && (
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <p className="text-foreground mb-4">
              Your account has been confirmed successfully!
            </p>
            <p className="text-muted-foreground text-sm">
              Redirecting to login...
            </p>
          </div>
        )}

        {!confirmed && !loading && (
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Invalid confirmation link. Please check your email and try again.
            </p>
            <Button onClick={() => navigate('/auth')} variant="outline">
              Back to Login
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ConfirmAccount;
