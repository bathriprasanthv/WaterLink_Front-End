import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { marketplaceService } from '../../services/marketplaceService';
import { useToast } from '../../context/ToastContext';
import { Breadcrumbs, Button, Card, Input, Select, Textarea } from '../../components/ui';

export default function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'General Inquiry', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [ticket, setTicket] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Missing fields', 'Please fill in your name, email, and message.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await marketplaceService.submitContactInquiry(form);
      setTicket(res);
      toast.success('Inquiry sent', `Ticket ${res.ticketId} created (simulated).`);
      setForm({ name: '', email: '', phone: '', topic: 'General Inquiry', message: '' });
    } catch (err) {
      toast.error('Submission failed', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} className="text-navy-300 mb-4" />
          <h1 className="text-3xl sm:text-4xl font-display font-black mb-2">Contact WaterLink</h1>
          <p className="text-navy-200 max-w-2xl text-sm sm:text-base">
            Questions about bookings, provider onboarding, or enterprise water contracts? Reach out to our Tamil Nadu operations desk.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          <Card>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-aqua-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-semibold text-ink text-sm">Operations Hub</h2>
                <p className="text-xs text-ink-secondary mt-1">Namakkal &amp; Coimbatore, Tamil Nadu, India</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-aqua-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-semibold text-ink text-sm">Support Helpline</h2>
                <p className="text-xs text-ink-secondary mt-1">+91 98765 00000 (Mon–Sat, 7 AM – 9 PM)</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-aqua-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-semibold text-ink text-sm">Email</h2>
                <p className="text-xs text-ink-secondary mt-1">support@waterlink.in</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="lg:col-span-2">
          <h2 className="text-lg font-display font-bold text-ink mb-4">Send Us a Message</h2>
          {ticket && (
            <div className="mb-4 p-3 rounded-card bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-100">
              Ticket <strong>{ticket.ticketId}</strong> recorded. Our support team will respond shortly (simulated).
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Karthik Subramanian"
              />
              <Input
                label="Email Address"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="karthik@example.com"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
              />
              <Select
                label="Topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                options={[
                  { value: 'General Inquiry', label: 'General Inquiry' },
                  { value: 'Enterprise / Bulk Water', label: 'Enterprise / Bulk Water' },
                  { value: 'Provider Onboarding', label: 'Provider Onboarding' },
                  { value: 'Booking Support', label: 'Booking Support' },
                ]}
              />
            </div>
            <Textarea
              label="Message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us how we can help..."
            />
            <Button type="submit" loading={submitting} leftIcon={<Send className="w-4 h-4" />}>
              Submit Inquiry
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
