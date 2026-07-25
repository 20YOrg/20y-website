import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getCurrentUser, getMarketReportBySlug, getActiveInvestors } from '@/lib/directus'

const BASE = process.env.NEXT_PUBLIC_DIRECTUS_URL
const TOKEN = process.env.DIRECTUS_TOKEN
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://20y.org'

export async function POST(req: NextRequest) {
  const cookieStore = await cookies()
  const token = cookieStore.get('directus_token')?.value
  if (!token) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const user = await getCurrentUser(token)
  if (!user?.admin_access) return NextResponse.json({ error: 'forbidden' }, { status: 403 })

  if (!BASE || !TOKEN) return NextResponse.json({ error: 'server' }, { status: 503 })

  const { slug } = await req.json()
  if (!slug) return NextResponse.json({ error: 'missing' }, { status: 400 })

  const report = await getMarketReportBySlug(slug, 'en')
  if (!report) return NextResponse.json({ error: 'not_found' }, { status: 404 })

  const investors = await getActiveInvestors()
  if (investors.length === 0) return NextResponse.json({ ok: true, sent: 0, failed: 0, total: 0 })

  const reportUrl = `${SITE_URL}/dashboard/market-reports/${report.slug}`

  const results = await Promise.allSettled(
    investors.map((investor) =>
      fetch(`${BASE}/utils/mail`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
        body: JSON.stringify({
          to: investor.email,
          subject: `New Market Report: ${report.title}`,
          html: `
            <p>Dear ${investor.investor_name || 'Investor'},</p>
            <p>A new market report is now available:</p>
            <h2 style="font-weight:600;margin:16px 0 8px;">${report.title}</h2>
            ${report.summary ? `<p>${report.summary}</p>` : ''}
            <p style="margin:24px 0;">
              <a href="${reportUrl}" style="display:inline-block;padding:10px 20px;border:1px solid #1a1a1a;color:#1a1a1a;text-decoration:none;">View Report</a>
            </p>
            <p style="color:#7a7a7a;font-size:13px;">— The 2ØY Team</p>
          `,
        }),
      })
    )
  )

  const sent = results.filter((r) => r.status === 'fulfilled' && r.value.ok).length
  const failed = investors.length - sent

  return NextResponse.json({ ok: true, sent, failed, total: investors.length })
}
