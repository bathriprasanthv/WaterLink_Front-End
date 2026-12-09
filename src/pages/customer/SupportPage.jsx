import { useState } from 'react';
import { Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { marketplaceService } from '../../services/marketplaceService';
import { Button, Card, Input, Textarea } from '../../components/ui';

export default function SupportPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await marketplaceService.submitContactInquiry({
        name: user?.name,
        email: user?.email,
        topic: subject || 'Customer Support',
        message,
      });
      toast.success('Support ticket created', `Ticket ${res.ticketId} logged (simulated).`);
      setSubject('');
      setMessage('');
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Help &amp; Support</h1>
        <p className="text-sm text-ink-secondary">Reach WaterLink support for booking assistance or billing questions.</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Need urgent tanker rescheduling"
          />
          <Textarea
            label="Describe your issue"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Include booking ID if applicable..."
          />
          <Button type="submit" loading={submitting} leftIcon={<Send className="w-4 h-4" />}>
            Submit Support Ticket
          </Button>
        </form>
      </Card>
    </div>
  );
}
