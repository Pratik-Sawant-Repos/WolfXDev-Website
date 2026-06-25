import { motion } from 'framer-motion';

interface TimelineProps {
  steps: {
    title: string;
    description: string;
    number: string;
  }[];
}

export function RollingTimeline({ steps }: TimelineProps) {
  return (
    <div className="container" style={{ position: 'relative', paddingBottom: 'var(--spacing-16)' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)' }}>
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'sticky',
              top: `calc(120px + ${index * 15}px)`,
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--spacing-8)',
              boxShadow: '0 -20px 40px rgba(0,0,0,0.2)', // Darker shadow to separate cards
              zIndex: index,
              display: 'flex',
              gap: 'var(--spacing-8)',
              alignItems: 'center',
              overflow: 'hidden'
            }}
          >
            {/* Step Number */}
            <div style={{
              fontSize: '8rem',
              fontWeight: 800,
              color: 'var(--text-tertiary)',
              opacity: 0.15,
              lineHeight: 1,
              fontFamily: 'var(--font-display)',
              minWidth: '150px'
            }}>
              {step.number}
            </div>
            
            <div>
              <div style={{ 
                color: '#3b82f6', 
                fontWeight: 600, 
                marginBottom: 'var(--spacing-2)',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Phase {step.number}
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-3)', color: 'var(--text-primary)' }}>
                {step.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '1.1rem', maxWidth: '600px' }}>
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
