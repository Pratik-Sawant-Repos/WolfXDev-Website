import { motion, useScroll, useTransform } from 'framer-motion'
import { BentoGrid, BentoItem } from '../components/BentoGrid'
import { AnimatedCard } from '../components/AnimatedCard'
import { DashboardPreview } from '../components/DashboardPreview'
import { ArrowRight, Cpu, Smartphone, BarChart } from 'lucide-react'
import { useProjectInquiry } from '../context/ProjectInquiryContext'

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -50]);
  const { openModal } = useProjectInquiry();

  return (
    <main>
      {/* Hero Section */}
      <section className="container" style={{ 
        paddingTop: 'calc(var(--spacing-32) + var(--spacing-16))',
        paddingBottom: 'var(--spacing-24)',
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '900px' }}
        >
          <div style={{
            display: 'inline-block',
            padding: '8px 16px',
            borderRadius: '9999px',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-light)',
            fontSize: '0.85rem',
            fontWeight: 500,
            marginBottom: 'var(--spacing-6)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#3b82f6', marginRight: '8px' }}></span>
            Premium Software Engineering Studio
          </div>
          <h1 style={{ 
            fontSize: 'clamp(3.5rem, 8vw, 6.5rem)', 
            marginBottom: 'var(--spacing-6)',
            letterSpacing: '-0.04em'
          }}>
            Engineering <br/>
            <span className="text-gradient">Excellence.</span>
          </h1>
          <p style={{ 
            fontSize: 'clamp(1.1rem, 2vw, 1.35rem)', 
            maxWidth: '650px', 
            marginBottom: 'var(--spacing-12)',
            lineHeight: 1.6,
            color: 'var(--text-secondary)'
          }}>
            We design and build world-class digital products that power modern businesses. No templates. Just pure, premium craftsmanship.
          </p>
          <div style={{ display: 'flex', gap: 'var(--spacing-4)', alignItems: 'center' }}>
            <button 
              onClick={openModal}
              style={{
                background: 'var(--text-primary)',
                color: 'var(--bg-primary)',
                padding: '16px 32px',
                borderRadius: '9999px',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '1.05rem',
                transition: 'transform 0.2s',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Start Your Project <ArrowRight size={18} />
            </button>
            <button style={{
              background: 'transparent',
              color: 'var(--text-primary)',
              padding: '16px 32px',
              borderRadius: '9999px',
              fontWeight: 500,
              fontSize: '1.05rem',
              border: '1px solid var(--border-medium)',
              transition: 'background 0.2s'
            }}>
              Our Process
            </button>
          </div>
        </motion.div>
      </section>

      {/* Capabilities Section - Bento Grid */}
      <section className="container" style={{ paddingBottom: 'var(--spacing-32)' }}>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginBottom: 'var(--spacing-12)' }}
        >
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: 'var(--spacing-4)' }}>
            Capabilities
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '1.1rem' }}>
            Comprehensive digital solutions engineered for scale, performance, and aesthetic perfection.
          </p>
        </motion.div>

        <BentoGrid>
          <BentoItem colSpan={2} rowSpan={2}>
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-8)' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-2)' }}>Enterprise Software</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Custom ERPs, CRMs, and robust backend systems designed to streamline complex business workflows.</p>
              </div>
              <div style={{ flex: 1, position: 'relative', marginTop: 'auto' }}>
                {/* Mock UI inserted here to show realistic dashboard */}
                <motion.div style={{ y: y1 }}>
                  <DashboardPreview />
                </motion.div>
              </div>
            </div>
          </BentoItem>

          <BentoItem delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-6)' }}>
                <Smartphone size={24} color="var(--text-primary)" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-2)' }}>Mobile Applications</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Native and cross-platform apps with award-winning UX/UI design.</p>
            </div>
          </BentoItem>

          <BentoItem delay={0.2}>
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-6)' }}>
                <Cpu size={24} color="var(--text-primary)" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-2)' }}>AI Automation</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Integrating intelligent algorithms to automate repetitive tasks and extract insights.</p>
            </div>
          </BentoItem>
          
          <BentoItem colSpan={3} delay={0.3}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--spacing-8)' }}>
              <div style={{ maxWidth: '400px' }}>
                <h3 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-4)' }}>SaaS Platforms</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-6)' }}>
                  We build scalable multi-tenant architectures with sleek interfaces, helping startups and enterprises launch powerful SaaS products.
                </p>
                <button style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500, color: '#3b82f6' }}>
                  Explore SaaS Architecture <ArrowRight size={16} />
                </button>
              </div>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <AnimatedCard>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <BarChart size={20} color="white" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>Analytics Engine</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Processing 10M+ events/day</div>
                    </div>
                  </div>
                  <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden' }}>
                    <motion.div 
                      initial={{ width: 0 }} 
                      whileInView={{ width: '85%' }} 
                      transition={{ duration: 1.5, delay: 0.5 }}
                      style={{ height: '100%', background: '#10b981' }} 
                    />
                  </div>
                </AnimatedCard>
              </div>
            </div>
          </BentoItem>

        </BentoGrid>
      </section>

      {/* CTA Section */}
      <section className="container" style={{ paddingBottom: 'var(--spacing-32)' }}>
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--spacing-16) var(--spacing-8)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative background glow */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            zIndex: 0,
            pointerEvents: 'none'
          }} />
          
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: 'var(--spacing-6)' }}>
              Ready to build something extraordinary?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: 'var(--spacing-8)' }}>
              Partner with WolfX Dev to engineer digital solutions that elevate your business above the competition.
            </p>
            <button style={{
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              padding: '16px 40px',
              borderRadius: '9999px',
              fontWeight: 600,
              fontSize: '1.1rem',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}>
              Start a Project
            </button>
          </div>
        </div>
      </section>

    </main>
  )
}
