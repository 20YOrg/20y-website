import { getTranslations, getLocale } from 'next-intl/server'
import Image from 'next/image'
import Link from 'next/link'
import HomeSubscribeForm from './HomeSubscribeForm'
import ScrollReveal from '@/components/ScrollReveal'
import AxisRule from '@/components/AxisRule'
import WorldMap from '@/components/WorldMap'
import GoldenSpiral from '@/components/GoldenSpiral'
import GoldenRatioFigure from '@/components/GoldenRatioFigure'

const MONO_LABEL: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 10,
  fontWeight: 600,
  color: '#7a7a7a',
  textTransform: 'uppercase',
  letterSpacing: '0.12em',
}

interface FundPillar {
  name: string
  assetType: string
  description: string
}

export default async function HomePage() {
  const t = await getTranslations('home')
  const locale = await getLocale()
  const pillars = t.raw('fund.pillars') as FundPillar[]

  return (
    <div className="relative">
      <div className="math-grid" />

      <div className="relative z-10">
        {/* Hero */}
        <section className="relative min-h-[80vh] flex items-center justify-center px-5 md:px-8 py-24">
          {/* φ backdrop — golden-rectangle construction at whisper contrast */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              overflow: 'hidden',
            }}
          >
            <div style={{ width: 'min(88vw, 880px)' }}>
              <GoldenSpiral />
            </div>
          </div>
          <ScrollReveal immediate>
            <div className="text-center mx-auto" style={{ maxWidth: 760 }}>
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: locale === 'zh' ? 'clamp(32px, 5.5vw, 58px)' : 'clamp(40px, 7vw, 84px)',
                  fontWeight: locale === 'zh' ? 500 : 300,
                  color: '#1a1a1a',
                  letterSpacing: locale === 'zh' ? '0.02em' : '-0.01em',
                  lineHeight: locale === 'zh' ? 1.35 : 1.05,
                  marginBottom: 32,
                }}
              >
                {t('headline')}
              </h1>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, fontWeight: 400, color: '#4a4a4a', lineHeight: 1.75, maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
                {t('subtitle')}
              </p>
            </div>
          </ScrollReveal>
        </section>

        <div className="mx-auto px-5 md:px-8" style={{ maxWidth: 1140 }}>
          <AxisRule ticks={7} />
        </div>

        {/* Our Fund — what we actually invest in, Pantera-style fact cards */}
        <div className="mx-auto px-5 md:px-8 py-24 md:py-32" style={{ maxWidth: 1140 }}>
          <ScrollReveal immediate delay={100}>
            <p style={{ ...MONO_LABEL, textAlign: 'center', marginBottom: 14 }}>
              {t('fund.sectionLabel')}
            </p>
            <p style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 'clamp(28px, 3.4vw, 38px)', color: '#1a1a1a', lineHeight: 1.25, textAlign: 'center', marginBottom: 48, marginLeft: 'auto', marginRight: 'auto', maxWidth: 640 }}>
              {t('fund.headline')}
            </p>

            {/* Three pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.name}
                  className="group relative"
                  style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '32px 28px', transition: 'border-color 0.4s ease' }}
                >
                  <span className="bracket-corner tl" />
                  <span className="bracket-corner tr" />
                  <span className="bracket-corner bl" />
                  <span className="bracket-corner br" />
                  <p style={{ ...MONO_LABEL, color: '#1C4A60', marginBottom: 12, minHeight: 30 }}>
                    {pillar.assetType}
                  </p>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 500, color: '#1a1a1a', lineHeight: 1.3, marginBottom: 12 }}>
                    {pillar.name}
                  </p>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: '#4a4a4a', lineHeight: 1.7, fontWeight: 400 }}>
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Investors — global reach, dotted world map */}
        <div className="mx-auto px-5 md:px-8 pb-24 md:pb-32" style={{ maxWidth: 1140 }}>
          <ScrollReveal immediate delay={100}>
            <p style={{ ...MONO_LABEL, textAlign: 'center', marginBottom: 28 }}>
              {t('investorsLabel')}
            </p>
            <WorldMap />
          </ScrollReveal>
        </div>

        {/* Founder highlight — pattern recognition proof point */}
        <div className="mx-auto px-5 md:px-8 pb-24 md:pb-32" style={{ maxWidth: 1140 }}>
          <ScrollReveal immediate delay={100}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ ...MONO_LABEL, marginBottom: 14 }}>
                {t('founderHighlight.linkLabel')}
              </p>
              <p style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 'clamp(22px, 3vw, 30px)', color: '#1a1a1a', lineHeight: 1.3, marginBottom: 18, maxWidth: 640, marginLeft: 'auto', marginRight: 'auto' }}>
                {t('founderHighlight.title')}
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: '#4a4a4a', lineHeight: 1.8, fontWeight: 400, marginBottom: 24, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
                {t('founderHighlight.body')}
              </p>
              <Link
                href="/founder"
                className="group inline-flex items-center gap-3"
                style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 400, color: '#1a1a1a' }}
              >
                {t('founderHighlight.cta')}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Our Ethos */}
        <div className="mx-auto px-5 md:px-8 pb-24 md:pb-32" style={{ maxWidth: 1140 }}>
          <section style={{ textAlign: 'center' }}>
            <div style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

              {/* Badge — ring gaps grow by φ (14, 14φ, 14φ²), a quiet golden-ratio nod */}
              <div style={{ position: 'relative', width: 180, height: 180, marginBottom: 40, flexShrink: 0 }}>
                <div style={{ position: 'absolute', inset: -73, borderRadius: '50%', border: '1px solid rgba(28,74,96,0.05)' }} />
                <div style={{ position: 'absolute', inset: -37, borderRadius: '50%', border: '1px solid rgba(28,74,96,0.09)' }} />
                <div style={{ position: 'absolute', inset: -14, borderRadius: '50%', border: '1px solid rgba(28,74,96,0.13)' }} />
                <div style={{
                  width: 180,
                  height: 180,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '1px solid #e5e5e5',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.06), 0 0 0 8px #ffffff',
                  transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="hover:scale-105"
                >
                  <Image
                    src="/inmathwetrust.png"
                    alt="In Math We Trust"
                    width={180}
                    height={180}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>

              {/* Label */}
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#B8973A', marginBottom: 16 }}>
                {t('ethosLabel')}
              </p>

              {/* Rule */}
              <div style={{ width: 40, height: 1, background: '#B8973A', marginBottom: 28 }} />

              {/* Text */}
              {[t('mission1'), t('mission2')].map((para, i) => (
                <ScrollReveal key={i} delay={i * 150}>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(16px, 1.8vw, 20px)', lineHeight: 1.9, color: '#1a1a1a', fontWeight: locale === 'zh' ? 400 : 600, textIndent: '2em', marginBottom: i === 0 ? 24 : 0 }}>
                    {para}
                  </p>
                </ScrollReveal>
              ))}

            </div>
          </section>
        </div>

        {/* Stay Informed — split card, brand white/black */}
        <div className="mx-auto px-5 md:px-8 pb-24 md:pb-32" style={{ maxWidth: 1140 }}>
          <ScrollReveal immediate delay={100}>
            <div
              className="grid grid-cols-1 md:grid-cols-2"
              style={{
                borderRadius: 20,
                overflow: 'hidden',
                backgroundColor: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid #e5e5e5',
              }}
            >
              <div style={{ padding: 'clamp(28px, 3.5vw, 44px) clamp(28px, 4vw, 52px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 600, color: '#1a1a1a', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16 }}>
                  {t('sections.subscribeLabel')}
                </p>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: '#4a4a4a', lineHeight: 1.8, fontWeight: 400, marginBottom: 24, maxWidth: 420 }}>
                  {t('sections.subscribeDesc')}
                </p>
                <HomeSubscribeForm
                  placeholder={t('sections.subscribePlaceholder')}
                  button={t('sections.subscribeButton')}
                  successMsg={t('sections.subscribeSuccess')}
                  duplicateMsg={t('sections.subscribeDuplicate')}
                  errorMsg={t('sections.subscribeError')}
                  invalidMsg={t('sections.subscribeInvalid')}
                />
              </div>
              <div style={{ position: 'relative', minHeight: 220, backgroundColor: '#fafaf9' }}>
                <GoldenRatioFigure />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
