import { motion } from 'framer-motion';
import { CheckCircle2, Diamond, Utensils, ShoppingBag, Shirt, HeartPulse, GraduationCap, Factory, Truck, Building2, Rocket, Code2, Cloud, ShieldCheck, BarChart, Smartphone, Settings } from 'lucide-react';
import { BentoGrid, BentoItem } from '../components/BentoGrid';

const industriesData = [
  {
    icon: <Diamond size={32} />, color: '#ec4899', // Pink
    title: 'Jewellery Industry', subtitle: 'Smart Jewellery Business Solutions',
    description: 'Transform your jewellery business with intelligent software built for modern retailers, wholesalers, and manufacturers.',
    solutions: ['Jewellery ERP', 'RFID Inventory Management', 'Billing & POS', 'Barcode Tracking', 'Order Management', 'CRM', 'E-Commerce', 'Gold Scheme Management', 'Analytics Dashboard', 'Mobile App'],
    benefits: ['Faster stock verification', 'Real-time inventory visibility', 'Reduced manual errors', 'Improved customer experience', 'Better business insights'],
    image: null
  },
  {
    icon: <Utensils size={32} />, color: '#f59e0b', // Amber
    title: 'Restaurant & Café', subtitle: 'Digital Solutions for Modern Restaurants',
    description: 'From ordering to kitchen management, we help restaurants simplify daily operations and deliver better customer experiences.',
    solutions: ['Restaurant POS', 'Online Food Ordering', 'QR Menu Systems', 'Kitchen Display System', 'Table Reservation', 'Delivery Management', 'Inventory Tracking', 'Loyalty Programs', 'Dashboard', 'Mobile App'],
    benefits: ['Faster service', 'Better order accuracy', 'Improved inventory control', 'Increased customer retention'],
    image: null
  },
  {
    icon: <ShoppingBag size={32} />, color: '#3b82f6', // Blue
    title: 'Retail & Supermarket', subtitle: 'Smarter Retail Management',
    description: 'Empower your retail business with software that simplifies sales, inventory, and customer management.',
    solutions: ['Retail ERP', 'POS Billing', 'Inventory Management', 'Barcode Solutions', 'Loyalty Programs', 'Customer CRM', 'Sales Analytics', 'Warehouse Integration', 'Supplier Management', 'Mobile POS'],
    benefits: ['Real-time stock tracking', 'Faster billing', 'Improved customer loyalty', 'Better sales reporting'],
    image: '/images/retail_tech.png' // Generated AI Image
  },
  {
    icon: <Shirt size={32} />, color: '#8b5cf6', // Purple
    title: 'Fashion & Garment', subtitle: 'Fashion Business Digital Transformation',
    description: 'Manage products, inventory, manufacturing, and customer orders with one integrated platform.',
    solutions: ['Inventory Management', 'Manufacturing ERP', 'POS Software', 'Fashion E-Commerce', 'Warehouse Management', 'Order Tracking', 'Customer CRM', 'Sales Dashboard', 'Mobile App'],
    benefits: ['Better inventory accuracy', 'Faster order processing', 'Improved warehouse operations', 'Enhanced customer experience'],
    image: null
  },
  {
    icon: <HeartPulse size={32} />, color: '#10b981', // Emerald
    title: 'Healthcare & Clinics', subtitle: 'Healthcare Management Simplified',
    description: 'Modern digital platforms designed to improve patient care and streamline hospital operations.',
    solutions: ['Hospital Management System', 'Clinic Management', 'Appointment Booking', 'Patient Records', 'Billing System', 'Pharmacy Management', 'Doctor Dashboard', 'Laboratory Integration', 'Mobile App'],
    benefits: ['Faster appointments', 'Digital patient records', 'Better operational efficiency', 'Improved patient experience'],
    image: '/images/healthcare_tech.png' // Generated AI Image
  },
  {
    icon: <GraduationCap size={32} />, color: '#f97316', // Orange
    title: 'Education', subtitle: 'Smart Learning Platforms',
    description: 'Helping educational institutions manage students, staff, communication, and academic operations digitally.',
    solutions: ['School ERP', 'College Management', 'Learning Management System', 'Student Portal', 'Attendance Management', 'Fee Management', 'Parent Communication', 'Examination Module', 'Mobile App'],
    benefits: ['Centralized management', 'Better communication', 'Digital learning experience', 'Efficient administration'],
    image: null
  },
  {
    icon: <Factory size={32} />, color: '#64748b', // Slate
    title: 'Manufacturing', subtitle: 'Intelligent Manufacturing Systems',
    description: 'Digitize production workflows, inventory, and operations with enterprise-grade software.',
    solutions: ['Manufacturing ERP', 'Production Planning', 'Inventory Tracking', 'Purchase Management', 'Quality Control', 'Warehouse Management', 'Reports & Analytics', 'Workforce Management'],
    benefits: ['Better production visibility', 'Reduced operational costs', 'Improved efficiency', 'Data-driven decisions'],
    image: null
  },
  {
    icon: <Truck size={32} />, color: '#0ea5e9', // Sky
    title: 'Logistics & Warehouse', subtitle: 'End-to-End Logistics Management',
    description: 'Software solutions that improve warehouse operations, shipment tracking, and supply chain visibility.',
    solutions: ['Warehouse Management', 'Shipment Tracking', 'Fleet Management', 'Barcode & RFID', 'Inventory Control', 'Delivery Management', 'Logistics Dashboard', 'Mobile Tracking App'],
    benefits: ['Faster deliveries', 'Better inventory control', 'Real-time shipment tracking', 'Reduced operational delays'],
    image: null
  },
  {
    icon: <Building2 size={32} />, color: '#6366f1', // Indigo
    title: 'Corporate Businesses', subtitle: 'Enterprise Business Solutions',
    description: 'Custom software that improves productivity, collaboration, and operational efficiency across departments.',
    solutions: ['Enterprise ERP', 'CRM', 'HRMS', 'Employee Portal', 'Task Management', 'Document Management', 'Business Dashboard', 'Workflow Automation'],
    benefits: ['Increased productivity', 'Better collaboration', 'Automated workflows', 'Improved reporting'],
    image: null
  },
  {
    icon: <Rocket size={32} />, color: '#ef4444', // Red
    title: 'Startups & Growing Businesses', subtitle: 'From Idea to Product',
    description: 'Helping startups launch faster with scalable software built for growth.',
    solutions: ['MVP Development', 'SaaS Platforms', 'Web Applications', 'Mobile Apps', 'Admin Dashboards', 'Subscription Platforms', 'Customer Portals', 'API Development'],
    benefits: ['Faster product launch', 'Lower development costs', 'Scalable architecture', 'Investor-ready products'],
    image: null
  }
];

export default function Industries() {
  return (
    <main style={{ overflowX: 'hidden' }}>
      
      {/* 1. HERO SECTION */}
      <section style={{ 
        position: 'relative', 
        minHeight: '70vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        paddingTop: 'var(--spacing-32)',
        paddingBottom: 'var(--spacing-16)'
      }}>
        <div className="mesh-bg" />
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div style={{
              display: 'inline-block', padding: '8px 16px', borderRadius: '9999px',
              background: 'var(--bg-glass)', border: '1px solid var(--border-light)',
              fontSize: '0.85rem', fontWeight: 500, marginBottom: 'var(--spacing-6)',
              textTransform: 'uppercase', letterSpacing: '0.05em', color: '#3b82f6'
            }}>
              Industries We Empower
            </div>
            <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', maxWidth: '1000px', margin: '0 auto var(--spacing-6)' }}>
              Software Solutions Built <br />
              <span className="text-gradient">Around Your Industry</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
              Every industry has unique challenges, workflows, and business goals. At WolfX Dev, we don't build generic software—we create tailored digital solutions designed around the way your business operates.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. INDUSTRIES WE SERVE (Alternating Layout) */}
      <section style={{ paddingBottom: 'var(--spacing-32)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-32)' }}>
          {industriesData.map((industry, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={index} style={{ 
                display: 'flex', 
                flexDirection: isEven ? 'row' : 'row-reverse',
                flexWrap: 'wrap',
                gap: 'var(--spacing-16)',
                alignItems: 'center'
              }}>
                
                {/* Content Side */}
                <div style={{ flex: '1 1 500px' }}>
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-4)' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${industry.color}20`, color: industry.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {industry.icon}
                      </div>
                      <h2 style={{ fontSize: '2.5rem' }}>{industry.title}</h2>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: 'var(--spacing-4)' }}>{industry.subtitle}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: 'var(--spacing-8)', lineHeight: 1.6 }}>
                      {industry.description}
                    </p>

                    <div style={{ marginBottom: 'var(--spacing-8)' }}>
                      <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-tertiary)', marginBottom: 'var(--spacing-4)' }}>Solutions We Build</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {industry.solutions.map((sol, i) => (
                          <span key={i} style={{ 
                            background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', 
                            padding: '6px 12px', borderRadius: '9999px', fontSize: '0.85rem', color: 'var(--text-primary)' 
                          }}>
                            {sol}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-tertiary)', marginBottom: 'var(--spacing-4)' }}>Business Benefits</h4>
                      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
                        {industry.benefits.map((benefit, i) => (
                          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}>
                            <CheckCircle2 size={18} color={industry.color} /> {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>

                {/* Visual Side */}
                <div style={{ flex: '1 1 500px' }}>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    style={{ 
                      width: '100%', 
                      height: '500px', 
                      borderRadius: 'var(--radius-xl)', 
                      overflow: 'hidden',
                      position: 'relative',
                      background: industry.image ? 'transparent' : `linear-gradient(135deg, ${industry.color}15, var(--bg-secondary))`
                    }}
                  >
                    {industry.image ? (
                      <img src={industry.image} alt={industry.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.5, backgroundImage: `radial-gradient(circle at 50% 50%, ${industry.color}20 0%, transparent 50%)` }} />
                    )}
                    {/* Inner glowing border */}
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 'inherit', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)', pointerEvents: 'none' }} />
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 3. WHY INDUSTRY-SPECIFIC SOFTWARE MATTERS */}
      <section style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-24) 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: 'var(--spacing-8)' }}>Why Industry-Specific Software Matters</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 'var(--spacing-6)' }}>
              Every business is different. Generic software often creates unnecessary complexity, slows down operations, and limits growth. At WolfX Dev, we design solutions around your industry's unique processes, ensuring that your software fits your business—not the other way around.
            </p>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Our approach focuses on understanding your workflow, identifying opportunities for automation, simplifying daily operations, and building software that grows alongside your business.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHAT EVERY SOLUTION INCLUDES */}
      <section className="container" style={{ padding: 'var(--spacing-32) 0' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-16)' }}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>What Every Solution Includes</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Every project is designed with a complete business ecosystem in mind.</p>
        </div>

        <BentoGrid>
          {[
            { 
              title: "Custom Web Applications", 
              description: "Blazing fast, responsive web applications tailored specifically to your unique business logic and workflows.", 
              icon: <Code2 size={24} />, 
              colSpan: 2, 
              rowSpan: 1, 
              color: '#3b82f6' 
            },
            { 
              title: "Mobile Apps", 
              description: "Native-feeling applications for iOS and Android, keeping your team and customers connected anywhere.", 
              icon: <Smartphone size={24} />, 
              colSpan: 1, 
              rowSpan: 2, 
              color: '#8b5cf6' 
            },
            { 
              title: "Admin Dashboards", 
              description: "Powerful backend interfaces to manage users, data, content, and system settings effortlessly.", 
              icon: <BarChart size={24} />, 
              colSpan: 1, 
              rowSpan: 1, 
              color: '#10b981' 
            },
            { 
              title: "Role-Based Access", 
              description: "Granular permissions and security roles ensuring data privacy across your entire organization.", 
              icon: <ShieldCheck size={24} />, 
              colSpan: 1, 
              rowSpan: 1, 
              color: '#f59e0b' 
            },
            { 
              title: "API Integrations", 
              description: "Seamless connection with third-party services, payment gateways, and legacy enterprise software.", 
              icon: <Settings size={24} />, 
              colSpan: 1, 
              rowSpan: 1, 
              color: '#6366f1' 
            },
            { 
              title: "Cloud Deployment", 
              description: "Scalable, secure hosting architecture on AWS or Google Cloud with automated CI/CD deployment pipelines.", 
              icon: <Cloud size={24} />, 
              colSpan: 2, 
              rowSpan: 1, 
              color: '#0ea5e9' 
            },
            { 
              title: "Future Scalability", 
              description: "Engineered from day one with enterprise-grade architecture to handle millions of users as your business continues to grow.", 
              icon: <Rocket size={24} />, 
              colSpan: 3, 
              rowSpan: 1, 
              color: '#ef4444' 
            },
          ].map((feature, i) => (
            <BentoItem key={i} delay={i * 0.05} colSpan={feature.colSpan as any} rowSpan={feature.rowSpan as any}>
               <div style={{ 
                 display: 'flex', 
                 flexDirection: 'column', 
                 height: '100%',
                 position: 'relative',
                 zIndex: 1
               }}>
                  {/* Subtle background glow based on feature color */}
                  <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-50%',
                    width: '100%',
                    height: '100%',
                    background: `radial-gradient(circle, ${feature.color}15 0%, transparent 70%)`,
                    pointerEvents: 'none',
                    zIndex: -1
                  }} />

                  <div style={{ 
                    color: feature.color, 
                    background: `${feature.color}15`, 
                    padding: '14px', 
                    borderRadius: '16px',
                    width: 'fit-content',
                    marginBottom: 'var(--spacing-8)',
                    border: `1px solid ${feature.color}30`
                  }}>
                    {feature.icon}
                  </div>
                  <h4 style={{ fontWeight: 600, fontSize: '1.35rem', marginBottom: 'var(--spacing-3)' }}>{feature.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginTop: 'auto' }}>
                    {feature.description}
                  </p>
               </div>
            </BentoItem>
          ))}
        </BentoGrid>
      </section>

      {/* 5. CLOSING CTA */}
      <section className="container" style={{ paddingBottom: 'var(--spacing-32)' }}>
        <div style={{
          background: 'linear-gradient(135deg, #0a0a0a, #1a1a1a)',
          color: 'white',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--spacing-24) var(--spacing-8)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginBottom: 'var(--spacing-6)', letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Built for Your Industry.<br/>Designed for Your Growth.
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.2rem', marginBottom: 'var(--spacing-12)', lineHeight: 1.6 }}>
              Whether you're a startup building your first product or an established enterprise modernizing your operations, WolfX Dev delivers industry-focused software solutions that help businesses streamline processes, improve efficiency, and achieve long-term growth through technology.
            </p>
            <button style={{
              background: 'white', color: '#0f172a',
              padding: '16px 40px', borderRadius: '9999px', fontWeight: 600, fontSize: '1.1rem',
              transition: 'transform 0.2s'
            }}>
              Let's Talk About Your Industry
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
