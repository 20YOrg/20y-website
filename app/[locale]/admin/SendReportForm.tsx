'use client'

import { useState } from 'react'

interface ReportOption {
  slug: string
  title: string
}

const labelStyle = {
  fontFamily: 'var(--font-sans)',
  fontSize: 12,
  color: '#7a7a7a',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
}

const inputStyle = {
  fontFamily: 'var(--font-sans)',
  fontSize: 15,
  color: '#1a1a1a',
  border: '1px solid #e5e5e5',
  padding: '10px 12px',
  outline: 'none',
  width: '100%',
}

export default function SendReportForm({ reports }: { reports: ReportOption[] }) {
  const [slug, setSlug] = useState(reports[0]?.slug ?? '')
  const [confirming, setConfirming] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [result, setResult] = useState<{ sent: number; failed: number; total: number } | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSend() {
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch('/api/admin/send-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setResult({ sent: data.sent, failed: data.failed, total: data.total })
        setStatus('success')
      } else {
        setErrorMsg(
          data.error === 'forbidden' ? 'You do not have permission to send reports.' :
          data.error === 'not_found' ? 'Report not found or not published.' :
          'Something went wrong. Please try again.'
        )
        setStatus('error')
      }
    } catch {
      setErrorMsg('Connection error. Please try again.')
      setStatus('error')
    } finally {
      setConfirming(false)
    }
  }

  if (reports.length === 0) {
    return (
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: '#7a7a7a' }}>
        No published market reports yet.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="report" style={labelStyle}>Market Report *</label>
        <select
          id="report"
          value={slug}
          onChange={(e) => { setSlug(e.target.value); setConfirming(false); setStatus('idle') }}
          style={{ ...inputStyle, cursor: 'pointer' }}
        >
          {reports.map((r) => (
            <option key={r.slug} value={r.slug}>{r.title}</option>
          ))}
        </select>
      </div>

      {status === 'success' && result && (
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: '#1a1a1a', border: '1px solid #e5e5e5', padding: '10px 14px' }}>
          Sent to {result.sent} of {result.total} investors{result.failed > 0 ? ` (${result.failed} failed)` : ''}.
        </p>
      )}
      {status === 'error' && (
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: '#b00' }}>{errorMsg}</p>
      )}

      {!confirming ? (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          disabled={status === 'loading'}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            color: '#1a1a1a',
            border: '1px solid #1a1a1a',
            padding: '10px 24px',
            background: 'none',
            cursor: 'pointer',
            alignSelf: 'flex-start',
          }}
          className="hover:bg-black hover:text-white transition-colors"
        >
          Send to All Investors
        </button>
      ) : (
        <div className="flex items-center gap-3 flex-wrap">
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: '#7a7a7a' }}>
            This will email every active investor. Send now?
          </p>
          <button
            type="button"
            onClick={handleSend}
            disabled={status === 'loading'}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              color: '#fff',
              border: '1px solid #1a1a1a',
              background: '#1a1a1a',
              padding: '8px 16px',
              cursor: status === 'loading' ? 'not-allowed' : 'pointer',
            }}
          >
            {status === 'loading' ? 'Sending…' : 'Confirm & Send'}
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            disabled={status === 'loading'}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              color: '#7a7a7a',
              border: '1px solid #e5e5e5',
              background: 'none',
              padding: '8px 16px',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}
