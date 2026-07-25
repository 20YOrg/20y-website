import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { getLocale } from 'next-intl/server'
import { getCurrentUser, getMarketReports } from '@/lib/directus'
import CreateInvestorForm from './CreateInvestorForm'
import SendReportForm from './SendReportForm'

export default async function AdminPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get('directus_token')?.value
  const locale = await getLocale()
  const loginPath = locale === 'en' ? '/auth/login' : `/${locale}/auth/login`

  if (!token) {
    redirect(loginPath)
  }

  const user = await getCurrentUser(token)
  if (!user?.admin_access) {
    redirect(loginPath)
  }

  const reports = (await getMarketReports('en')).map((r) => ({ slug: r.slug, title: r.title }))

  return (
    <>
      <CreateInvestorForm />

      <div className="mx-auto px-5 md:px-8 pb-24" style={{ maxWidth: 520 }}>
        <hr style={{ border: 'none', borderTop: '1px solid #e5e5e5', margin: '0 0 40px' }} />

        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 400, color: '#1a1a1a', marginBottom: 8 }}>
          Send Market Report
        </h2>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: '#7a7a7a', marginBottom: 32, lineHeight: 1.6 }}>
          Emails a summary and a link to view the full report in the dashboard.
        </p>

        <SendReportForm reports={reports} />
      </div>
    </>
  )
}
