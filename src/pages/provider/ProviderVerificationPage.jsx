import { useState } from 'react';
import { CheckCircle2, FileCheck2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { COMPLIANCE_NOTICES } from '../../utils/constants';
import { Badge, Button, Card, FileUpload } from '../../components/ui';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';

export default function ProviderVerificationPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [uploaded, setUploaded] = useState([
    'Business Registration / GST Certificate.pdf',
    'Authorized Signatory ID Proof.pdf',
  ]);

  const handleFiles = (files) => {
    const names = files.map((f) => f.name);
    setUploaded((prev) => [...prev, ...names]);
    toast.success('Documents queued', `${names.length} document(s) attached for admin verification (simulated).`);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-black text-ink">Documents &amp; Verification</h1>
          <p className="text-sm text-ink-secondary">Submit licenses, FSSAI/source permits, or rig approvals for review.</p>
        </div>
        <Badge variant={user?.verificationStatus === 'Verified' ? 'success' : 'warning'}>
          Status: {user?.verificationStatus || 'Pending'}
        </Badge>
      </div>

      <ComplianceBanner variant="info" title="No Pay-to-Verify Policy">
        {COMPLIANCE_NOTICES.VERIFICATION_NOT_PAID}
      </ComplianceBanner>

      <Card>
        <h2 className="text-base font-display font-bold text-ink mb-3">Submitted Documents</h2>
        <ul className="space-y-2 mb-5">
          {uploaded.map((doc, idx) => (
            <li key={`${doc}-${idx}`} className="flex items-center justify-between p-2.5 rounded-card bg-surface-muted/50 text-xs">
              <span className="inline-flex items-center gap-2 text-ink font-medium">
                <FileCheck2 className="w-4 h-4 text-aqua-500" />
                {doc}
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> On File
              </span>
            </li>
          ))}
        </ul>

        <FileUpload
          label="Upload Additional Compliance Document"
          multiple
          onFilesSelected={handleFiles}
        />
      </Card>
    </div>
  );
}
