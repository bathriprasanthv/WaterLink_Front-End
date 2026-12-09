import { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { Badge, Card, Spinner } from '../../components/ui';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getCustomers()
      .then(setCustomers)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Customers &amp; Business Accounts</h1>
        <p className="text-sm text-ink-secondary">Registered households, apartments, and enterprise buyers.</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
              <tr>
                <th className="py-2.5 pr-4">Name</th>
                <th className="py-2.5 pr-4">Email</th>
                <th className="py-2.5 pr-4">Role</th>
                <th className="py-2.5 pr-4">City</th>
                <th className="py-2.5">Plan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 pr-4 font-semibold text-ink">{c.name}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{c.email}</td>
                  <td className="py-3 pr-4"><Badge variant="aqua" className="capitalize">{c.role}</Badge></td>
                  <td className="py-3 pr-4 text-ink-secondary">{c.city || 'Namakkal'}</td>
                  <td className="py-3 text-ink-secondary">{c.plan || 'Basic Access'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
