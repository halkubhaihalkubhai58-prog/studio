'use client';

import { useState } from 'react';
import { QrCode, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UpiCard } from '@/components/assistant/upi-card';
import { isValidUpiId, type UpiDetails } from '@/lib/upi';

export function UpiGenerator() {
  const [upiId, setUpiId] = useState('');
  const [naam, setNaam] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [result, setResult] = useState<UpiDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = () => {
    const trimmed = upiId.trim();
    if (!isValidUpiId(trimmed)) {
      setError('कृपया मान्य UPI ID डालें (जैसे naam@upi)');
      setResult(null);
      return;
    }
    const amountNum = amount ? Number.parseFloat(amount) : undefined;
    if (amount && (!Number.isFinite(amountNum) || (amountNum as number) <= 0)) {
      setError('राशि 0 से अधिक होनी चाहिए');
      setResult(null);
      return;
    }
    setError(null);
    setResult({
      upiId: trimmed,
      naam: naam.trim() || undefined,
      amount: amountNum,
      note: note.trim() || undefined,
    });
  };

  return (
    <div className="flex flex-col gap-6 p-4 h-full overflow-y-auto">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleGenerate();
        }}
        className="flex flex-col gap-3"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="upi-id" className="text-sm text-muted-foreground">
            UPI ID <span className="text-destructive">*</span>
          </label>
          <Input
            id="upi-id"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            placeholder="naam@upi"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="upi-naam" className="text-sm text-muted-foreground">
            प्राप्तकर्ता का नाम
          </label>
          <Input
            id="upi-naam"
            value={naam}
            onChange={(e) => setNaam(e.target.value)}
            placeholder="जैसे रमेश कुमार"
          />
        </div>

        <div className="flex gap-3">
          <div className="flex flex-col gap-1.5 flex-1">
            <label htmlFor="upi-amount" className="text-sm text-muted-foreground">
              राशि (रुपये)
            </label>
            <Input
              id="upi-amount"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="500"
            />
          </div>
          <div className="flex flex-col gap-1.5 flex-1">
            <label htmlFor="upi-note" className="text-sm text-muted-foreground">
              नोट
            </label>
            <Input
              id="upi-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="जैसे किराया"
            />
          </div>
        </div>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}

        <Button type="submit">
          <QrCode className="w-4 h-4 mr-2" aria-hidden="true" />
          लिंक और QR बनाएँ
        </Button>
      </form>

      {result ? (
        <div className="flex justify-center">
          <UpiCard {...result} />
        </div>
      ) : null}

      <div className="flex items-start gap-2 rounded-lg border border-border bg-card px-3 py-2.5">
        <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-muted-foreground leading-relaxed text-pretty">
          यह टूल सिर्फ़ एक सुरक्षित UPI लिंक/QR बनाता है। असली भुगतान हमेशा आप
          खुद अपने UPI ऐप (GPay, PhonePe, Paytm आदि) में UPI PIN डालकर करते
          हैं। अपना UPI PIN या OTP किसी के साथ साझा न करें।
        </p>
      </div>
    </div>
  );
}
