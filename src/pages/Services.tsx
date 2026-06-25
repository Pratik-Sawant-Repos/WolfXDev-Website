import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cloud, Code2, Database, LayoutTemplate, Smartphone, Server } from 'lucide-react';
import { BentoGrid, BentoItem } from '../components/BentoGrid';
import { AnimatedCard } from '../components/AnimatedCard';
import { DashboardPreview } from '../components/DashboardPreview';
import { MobileMockup } from '../components/MobileMockup';
import { RollingTimeline } from '../components/RollingTimeline';
import { Accordion } from '../components/Accordion';

export default function Services() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <main style={{ overflowX: 'hidden' }}>
      
      {/* 1. HERO SECTION */}
      <section style={{ 
        position: 'relative', 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        paddingTop: 'var(--spacing-16)'
      }}>
        {/* Abstract Background Visual using generated image */}
        <motion.div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          y: heroY,
          opacity: heroOpacity,
          zIndex: -1
        }}>
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
            zIndex: 1
          }} />
          <img 
            src="/images/workspace.png" 
            alt="Modern Workspace" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} 
          />
        </motion.div>

        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', maxWidth: '1000px', margin: '0 auto var(--spacing-6)' }}>
              Transforming Ideas Into <br />
              <span className="text-gradient">Powerful Digital Products</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto var(--spacing-12)', lineHeight: 1.6 }}>
              From modern websites and mobile applications to enterprise software, AI-powered automation, ERP systems, CRM platforms, and scalable cloud applications, we build technology that drives growth and improves operational efficiency.
            </p>
            <div style={{ display: 'flex', gap: 'var(--spacing-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button style={{
                background: 'var(--text-primary)', color: 'var(--bg-primary)',
                padding: '16px 32px', borderRadius: '9999px', fontWeight: 600, fontSize: '1.05rem',
                display: 'flex', alignItems: 'center', gap: '8px'
              }}>
                Start Your Project <ArrowRight size={20} />
              </button>
              <button style={{
                background: 'var(--bg-glass)', color: 'var(--text-primary)',
                padding: '16px 32px', borderRadius: '9999px', fontWeight: 600, fontSize: '1.05rem',
                border: '1px solid var(--border-medium)', backdropFilter: 'blur(10px)'
              }}>
                Schedule a Free Consultation
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHAT WE BUILD (Bento Grid Layout) */}
      <section className="container" style={{ paddingBottom: 'var(--spacing-32)' }}>
        <div style={{ marginBottom: 'var(--spacing-16)' }}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>What We Build</h2>
        </div>

        <BentoGrid>
          <BentoItem colSpan={2} rowSpan={2}>
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ marginBottom: 'var(--spacing-8)' }}>
                <h3 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-4)' }}>Enterprise Web Applications</h3>
                <p style={{ color: 'var(--text-secondary)' }}>ERP Systems, CRM Platforms, Inventory Management, HRMS, Billing Software, Warehouse Management, Task Management, Business Automation Platforms.</p>
              </div>
              <div style={{ marginTop: 'auto', transform: 'translateX(20px)', width: 'calc(100% + 40px)' }}>
                <DashboardPreview />
              </div>
            </div>
          </BentoItem>

          <BentoItem rowSpan={2} delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ marginBottom: 'var(--spacing-8)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-4)' }}>Mobile Application Development</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Android Apps, iOS Apps, Cross-platform Apps, Business Apps, Delivery Apps, CRM Apps, ERP Mobile Apps.</p>
              </div>
              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'center' }}>
                <MobileMockup />
              </div>
            </div>
          </BentoItem>

          <BentoItem colSpan={3} delay={0.2}>
             <div style={{ display: 'flex', gap: 'var(--spacing-8)', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 300px' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-4)' }}>AI & Automation</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>AI Assistants, Workflow Automation, Business Automation, AI Chatbots, Document Processing, Intelligent Reports, Process Optimization.</p>
                </div>
                <div style={{ flex: '1 1 300px' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-4)' }}>Dashboard & Analytics</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Business Intelligence Dashboards, Executive Dashboards, KPI Monitoring, Reports, Sales Analytics, Inventory Analytics.</p>
                </div>
                <div style={{ flex: '1 1 300px' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-4)' }}>API & Cloud Solutions</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>REST APIs, Cloud Deployment, Hosting, Server Management, Backup Systems, Security, Performance Optimization.</p>
                </div>
             </div>
          </BentoItem>
        </BentoGrid>
      </section>

      {/* 3. BUSINESS SOLUTIONS (Sticky Sidebar Layout) */}
      <section className="container" style={{ paddingBottom: 'var(--spacing-32)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-16)' }}>
          <div style={{ flex: '1 1 400px' }}>
            <div style={{ position: 'sticky', top: '120px' }}>
              <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: 'var(--spacing-6)' }}>
                Focus on <br/><span className="text-gradient">Business Outcomes.</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '400px' }}>
                Instead of just writing code, we architect solutions that directly impact your bottom line, efficiency, and scale.
              </p>
              <div style={{ marginTop: 'var(--spacing-12)', width: '100%', height: '300px', borderRadius: 'var(--radius-xl)', overflow: 'hidden', position: 'relative' }}>
                <img src="/images/business.png" alt="Business Growth" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
          
          <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
            {[
              "Increase Business Productivity",
              "Reduce Manual Work",
              "Automate Business Processes",
              "Improve Customer Experience",
              "Real-Time Business Insights",
              "Digital Transformation",
              "Workflow Automation",
              "Scalable Business Systems",
              "Secure Enterprise Platforms"
            ].map((solution, i) => (
              <AnimatedCard key={i} delay={i * 0.1}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
                  <div style={{ color: '#3b82f6' }}><CheckCircle2 size={24} /></div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 500 }}>{solution}</h4>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR DEVELOPMENT PROCESS (Sticky Rolling Cards) */}
      <section style={{ paddingBottom: 'var(--spacing-32)' }}>
        <div className="container" style={{ marginBottom: 'var(--spacing-16)' }}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>Our Development Process</h2>
        </div>
        <RollingTimeline steps={[
          { number: "01", title: "Discovery", description: "Understanding your vision, target audience, and business objectives." },
          { number: "02", title: "Business Analysis", description: "Mapping out technical requirements and feasibility studies." },
          { number: "03", title: "Planning", description: "Creating architecture diagrams, data models, and project timelines." },
          { number: "04", title: "UI/UX Design", description: "Crafting premium interfaces and seamless user journeys." },
          { number: "05", title: "Development", description: "Writing clean, scalable, and secure code." },
          { number: "06", title: "Testing", description: "Rigorous QA to ensure bug-free, high-performance delivery." },
          { number: "07", title: "Deployment", description: "Smooth launch onto secure cloud infrastructure." },
          { number: "08", title: "Training", description: "Onboarding your team onto the new platform." },
          { number: "09", title: "Maintenance", description: "Ongoing support, updates, and feature enhancements." },
        ]} />
      </section>

      {/* 5. TECHNOLOGIES (Floating Cards) */}
      <section className="container" style={{ paddingBottom: 'var(--spacing-32)', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: 'var(--spacing-16)' }}>Technologies We Master</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-4)', justifyContent: 'center', maxWidth: '1000px', margin: '0 auto' }}>
          {[
            { name: "React", icon: <Code2 /> }, { name: "Next.js", icon: <LayoutTemplate /> },
            { name: "Node.js", icon: <Server /> }, { name: "Python", icon: <Code2 /> },
            { name: "React Native", icon: <Smartphone /> }, { name: "PostgreSQL", icon: <Database /> },
            { name: "AWS", icon: <Cloud /> }, { name: "GraphQL", icon: <Server /> }
          ].map((tech, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--spacing-4) var(--spacing-8)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '1.1rem',
                fontWeight: 500,
                boxShadow: 'var(--shadow-sm)'
              }}
              whileHover={{ y: -5, boxShadow: 'var(--shadow-md)', borderColor: 'var(--border-medium)' }}
            >
              <span style={{ color: 'var(--text-tertiary)' }}>{tech.icon}</span>
              {tech.name}
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. STATISTICS (Animated Counters) */}
      <section style={{ background: '#0a0a0a', color: 'white', padding: 'var(--spacing-24) 0', marginBottom: 'var(--spacing-32)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-12)' }}>
          <StatCounter value={150} label="Projects Delivered" suffix="+" />
          <StatCounter value={24} label="Industries Served" />
          <StatCounter value={99} label="Client Satisfaction" suffix="%" />
          <StatCounter value={24} label="Support Available" suffix="/7" />
        </div>
      </section>

      {/* 7. FAQ (Accordion) */}
      <section className="container" style={{ paddingBottom: 'var(--spacing-32)', maxWidth: '900px' }}>
        <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: 'var(--spacing-16)', textAlign: 'center' }}>
          Frequently Asked Questions
        </h2>
        <Accordion items={[
          { title: "What is your typical project timeline?", content: "Timelines vary based on complexity. A custom corporate website might take 4-6 weeks, while a full-scale enterprise ERP can take 3-6 months. We provide clear milestones during the Discovery phase." },
          { title: "Do you offer post-launch maintenance?", content: "Absolutely. We offer tailored maintenance packages to ensure your software remains secure, up-to-date, and optimized as your business scales." },
          { title: "Who owns the intellectual property (IP)?", content: "Upon final payment, you own 100% of the intellectual property and source code. We build it for you, and it belongs to you." },
          { title: "Do you handle cloud hosting and deployment?", content: "Yes, we architect scalable hosting solutions on AWS, Azure, or Google Cloud depending on your compliance, performance, and budget requirements." },
          { title: "Can you integrate with our existing software?", content: "Yes. We specialize in API integrations, connecting your new application seamlessly with your legacy ERP, CRM, payment gateways, or third-party services." }
        ]} />
      </section>

      {/* 8. FINAL CTA */}
      <section className="container" style={{ paddingBottom: 'var(--spacing-32)' }}>
        <div style={{
          background: 'linear-gradient(135deg, #0f172a, #1e293b)',
          color: 'white',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--spacing-16) var(--spacing-8)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative abstract shape */}
          <div style={{
            position: 'absolute', top: '-50%', left: '-20%', width: '100%', height: '200%',
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 60%)',
            pointerEvents: 'none'
          }} />
          
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginBottom: 'var(--spacing-6)', letterSpacing: '-0.02em' }}>
              Let's Build Something Amazing Together.
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.2rem', marginBottom: 'var(--spacing-12)', lineHeight: 1.6 }}>
              Whether you're launching a startup, digitizing an enterprise, or automating your business operations, WolfX Dev is ready to transform your ideas into scalable digital products.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', alignItems: 'center' }}>
              <button style={{
                background: 'white', color: '#0f172a',
                padding: '16px 40px', borderRadius: '9999px', fontWeight: 600, fontSize: '1.1rem',
                transition: 'transform 0.2s'
              }}>
                Contact Us Today
              </button>
              <div style={{ marginTop: 'var(--spacing-6)', display: 'flex', gap: 'var(--spacing-6)', color: '#94a3b8', fontSize: '0.95rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <span>📞 +91 7020092352</span>
                <span>📧 contact.wolfxdev@gmail.com</span>
                <span>📍 Pune, Maharashtra, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

// Helper component for animating stats
function StatCounter({ value, label, suffix = '' }: { value: number, label: string, suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Note: True number animation requires framer-motion useSpring, 
  // but for simplicity and performance we'll just animate opacity/y 
  // and display the value immediately upon view.
  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      style={{ textAlign: 'center' }}
    >
      <div style={{ fontSize: '4rem', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: 'var(--spacing-2)', color: '#3b82f6' }}>
        {value}{suffix}
      </div>
      <div style={{ fontSize: '1.1rem', color: '#a1a1aa' }}>
        {label}
      </div>
    </motion.div>
  );
}
