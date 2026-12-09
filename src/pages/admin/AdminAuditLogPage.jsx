import { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { Badge, Card, Spinner } from '../../components/ui';

export default function AdminAuditLogPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getAuditLogs()
      .then(setLogs)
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
        <h1 className="text-2xl font-display font-black text-ink">Admin Audit Log</h1>
        <p className="text-sm text-ink-secondary">Immutable trail of verification decisions, commission updates, and policy actions.</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
              <tr>
                <th className="py-2.5 pr-4">Log ID</th>
                <th className="py-2.5 pr-4">Actor</th>
                <th className="py-2.5 pr-4">Action</th>
                <th className="py-2.5 pr-4">Target</th>
                <th className="py-2.5">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {logs.map((l) => (
                <tr key={l.id}>
                  <td className="py-3 pr-4 font-mono text-xs text-ink">{l.id}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{l.actor}</td>
                  <td className="py-3 pr-4"><Badge variant="aqua">{l.action}</Badge></td>
                  <td className="py-3 pr-4 text-ink">{l.target}</td>
                  <td className="py-3 text-xs text-ink-muted">{l.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
