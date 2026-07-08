'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Check, ExternalLink, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildUpiLink, formatInr, type UpiDetails } from '@/lib/upi';

export function UpiCard({ upiId, naam, amount, note }: UpiDetails) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const upiLink = buildUpiLink({ upiId, naam, amount, note });

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(upiLink, {
      width: 220,
      margin: 1,
      color: { dark: '#000000', light: '#ffffff' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl(null);
      });
    return () => {
      cancelled = true;
    };
  }, [upiLink]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(upiLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="rounded-xl border border-primary/30 bg-card p-4 flex flex-col gap-4 max-w-sm">
      <div className="flex items-center gap-2 text-primary">
        <IndianRupee className="w-5 h-5" aria-hidden="true" />
        <h3 className="text-sm font-semibold tracking-normal normal-case font-sans">
          UPI पेमेंट लिंक तैयार है
        </h3>
      </div>

      <dl className="flex flex-col gap-1 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">UPI ID</dt>
          <dd className="text-foreground break-all text-right">{upiId}</dd>
        </div>
        {naam ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">नाम</dt>
            <dd className="text-foreground text-right">{naam}</dd>
          </div>
        ) : null}
        {amount && amount > 0 ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">राशि</dt>
            <dd className="text-primary font-semibold text-right">
              {formatInr(amount)}
            </dd>
          </div>
        ) : null}
        {note ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">नोट</dt>
            <dd className="text-foreground text-right">{note}</dd>
          </div>
        ) : null}
      </dl>

      {qrDataUrl ? (
        <div className="flex justify-center rounded-lg bg-white p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qrDataUrl || "/placeholder.svg"}
            alt={`${upiId} के लिए UPI पेमेंट QR कोड`}
            width={200}
            height={200}
          />
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <Button asChild className="w-full">
          <a href={upiLink}>
            <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
            UPI ऐप में खोलें
          </a>
        </Button>
        <Button variant="outline" className="w-full" onClick={handleCopy}>
          {copied ? (
            <Check className="w-4 h-4 mr-2" aria-hidden="true" />
          ) : (
            <Copy className="w-4 h-4 mr-2" aria-hidden="true" />
          )}
          {copied ? 'कॉपी हो गया' : 'लिंक कॉपी करें'}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed text-pretty">
        भुगतान आप स्वयं अपने UPI ऐप में राशि जाँचकर और UPI PIN डालकर करेंगे। यह
        ऐप कभी अपने आप पेमेंट नहीं करता।
      </p>
    </div>
  );
}
