import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { authService } from '../../services/authService';
import { useToast } from '../../context/ToastContext';
import { Badge, Button, Card, Input } from '../../components/ui';

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [identifier, setIdentifier] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authService.requestPasswordReset(identifier);
      setResult(res.simulatedMessage);
      toast.success('Reset requested', 'Check the confirmation note below.');
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <Badge variant="aqua" className="mb-2">Account Recovery</Badge>
      <h1 className="text-2xl font-display font-black text-ink mb-1">Reset Password</h1>
      <p className="text-sm text-ink-secondary mb-5">
        Enter your registered email or phone number to receive simulated recovery instructions.
      </p>

      {result && (
        <div className="mb-4 p-3 rounded-card bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-100">
          {result}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email or Phone Number"
          required
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="karthik@example.com"
        />
        <Button type="submit" fullWidth loading={loading} leftIcon={<MailCheck className="w-4 h-4" />}>
          Send Reset Link
        </Button>
      </form>

      <div className="mt-5 pt-4 border-t border-surface-border text-center text-xs">
        <Link to="/login" className="text-aqua-600 dark:text-aqua-400 font-semibold hover:underline">
          ← Back to Sign In
        </Link>
      </div>
    </Card>
  );
}
