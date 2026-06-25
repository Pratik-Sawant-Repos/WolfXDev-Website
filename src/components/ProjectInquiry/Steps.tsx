import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Monitor, Smartphone, ShoppingCart, Globe, LayoutDashboard, Cpu, Code2, 
  Server, CheckCircle2, Factory, Building2, Store, Edit3, ChevronDown,
  Mail, MessageCircle, Phone, Video, Briefcase
} from 'lucide-react';
import styles from './Steps.module.css';
import type { FormData } from './ProjectInquiryModal';

interface StepsProps {
  currentStep: number;
  formData: FormData;
  updateFormData: (section: keyof FormData, data: any) => void;
  isSuccess: boolean;
  onEditSection: (stepNum: number) => void;
  closeModal: () => void;
}

import React from 'react';

interface SelectOption {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

function CustomSelect({ value, options, onChange, placeholder = "Select an option" }: { value: string, options: SelectOption[], onChange: (val: string) => void, placeholder?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find(o => o.value === value);

  return (
    <div className={styles.customSelectContainer} ref={ref}>
      <div 
        className={`${styles.customSelectHeader} ${isOpen ? styles.open : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          {selectedOption ? (
            <>
              {selectedOption.icon && <span className={styles.customSelectIcon}>{selectedOption.icon}</span>}
              {selectedOption.label}
            </>
          ) : placeholder}
        </span>
        <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} />
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className={styles.customSelectDropdown}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {options.map(opt => (
              <div 
                key={opt.value} 
                className={styles.customSelectOption}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}
              >
                {opt.icon && <span className={styles.customSelectIcon}>{opt.icon}</span>}
                {opt.label}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 50 : -50,
    opacity: 0,
  }),
};

export default function Steps({ currentStep, formData, updateFormData, isSuccess, onEditSection, closeModal }: StepsProps) {

  const handleInputChange = (section: keyof FormData, field: string, value: any) => {
    updateFormData(section, (prev: any) => ({ ...prev, [field]: value }));
  };

  const handleArrayToggle = (section: 'projectType' | 'requirements', item: string) => {
    updateFormData(section, (prev: string[]) => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  if (isSuccess) {
    return (
      <motion.div 
        className={styles.successContainer}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.successIconWrapper}>
          <CheckCircle2 size={40} className={styles.successIcon} />
        </div>
        <h2>Thank You!</h2>
        <p style={{marginBottom: '1rem'}}>Your project inquiry has been successfully submitted.</p>
        <p style={{fontSize: '1rem'}}>
          Our business consultants and solution architects will carefully review your requirements.
          Within the next <strong>24 business hours</strong>, one of our experts will contact you to discuss your project, understand your goals in more detail, and recommend the most suitable solution.
        </p>

        <div className={styles.nextStepsBox}>
          <h3>What Happens Next?</h3>
          <ul className={styles.nextStepsList}>
            <li><CheckCircle2 size={16}/> Requirement Review</li>
            <li><CheckCircle2 size={16}/> Initial Consultation</li>
            <li><CheckCircle2 size={16}/> Business Discussion</li>
            <li><CheckCircle2 size={16}/> Solution Planning</li>
            <li><CheckCircle2 size={16}/> Timeline Estimation</li>
            <li><CheckCircle2 size={16}/> Project Proposal</li>
            <li><CheckCircle2 size={16}/> Kickoff Meeting</li>
          </ul>
        </div>

        <div className={styles.successActions}>
          <button className={styles.btnSecondary} onClick={closeModal}>Return to Website</button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className={styles.stepsContainer}>
      <motion.div
        key={currentStep}
        className={styles.stepContent}
        custom={1}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
      >
        
        {/* Step 0: Welcome Screen */}
        {currentStep === 0 && (
          <div className={styles.welcomeScreen}>
            <span className={styles.welcomeBadge}>Welcome to WolfX Dev 👋</span>
            <h2 className={styles.welcomeTitle}>Let's Build Something Extraordinary Together</h2>
            <p className={styles.welcomeDesc}>
              Thank you for considering WolfX Dev as your technology partner. Our experienced team has successfully delivered digital products for startups, growing businesses, and enterprises across multiple industries.
            </p>
            <p className={styles.welcomeDesc}>
              Completing this short project questionnaire will help us understand your vision and prepare for a productive discovery session.
            </p>
            
            <div className={styles.receiveBox}>
              <h3>What You'll Receive</h3>
              <ul className={styles.receiveList}>
                <li><CheckCircle2 size={18} className={styles.iconAccent} /> Free Project Consultation</li>
                <li><CheckCircle2 size={18} className={styles.iconAccent} /> Requirement Analysis</li>
                <li><CheckCircle2 size={18} className={styles.iconAccent} /> Technology Recommendation</li>
                <li><CheckCircle2 size={18} className={styles.iconAccent} /> Estimated Timeline</li>
                <li><CheckCircle2 size={18} className={styles.iconAccent} /> Budget Guidance</li>
                <li><CheckCircle2 size={18} className={styles.iconAccent} /> Solution Architecture Suggestions</li>
                <li><CheckCircle2 size={18} className={styles.iconAccent} /> Development Roadmap</li>
              </ul>
            </div>
            
            <p className={styles.timeEst}>Estimated Time: <strong>3–5 Minutes</strong></p>
          </div>
        )}

        {/* Step 1: About You */}
        {currentStep === 1 && (
          <div className={styles.grid}>
            <div className={styles.formGroup}>
              <input type="text" id="fullName" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.fullName} onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)} />
              <label htmlFor="fullName" className={styles.floatingLabel}>Full Name *</label>
            </div>
            <div className={styles.formGroup}>
              <input type="email" id="email" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.email} onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)} />
              <label htmlFor="email" className={styles.floatingLabel}>Business Email *</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="companyName" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.companyName} onChange={(e) => handleInputChange('personalInfo', 'companyName', e.target.value)} />
              <label htmlFor="companyName" className={styles.floatingLabel}>Company Name</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="jobTitle" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.jobTitle} onChange={(e) => handleInputChange('personalInfo', 'jobTitle', e.target.value)} />
              <label htmlFor="jobTitle" className={styles.floatingLabel}>Job Title</label>
            </div>
            <div className={styles.formGroup}>
              <input type="tel" id="phone" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.phone} onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)} />
              <label htmlFor="phone" className={styles.floatingLabel}>Phone Number</label>
            </div>
            <div className={styles.formGroup}>
              <input type="tel" id="whatsapp" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.whatsapp} onChange={(e) => handleInputChange('personalInfo', 'whatsapp', e.target.value)} />
              <label htmlFor="whatsapp" className={styles.floatingLabel}>WhatsApp Number (Optional)</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="country" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.country} onChange={(e) => handleInputChange('personalInfo', 'country', e.target.value)} />
              <label htmlFor="country" className={styles.floatingLabel}>Country</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="city" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.city} onChange={(e) => handleInputChange('personalInfo', 'city', e.target.value)} />
              <label htmlFor="city" className={styles.floatingLabel}>City</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="industry" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.industry} onChange={(e) => handleInputChange('personalInfo', 'industry', e.target.value)} />
              <label htmlFor="industry" className={styles.floatingLabel}>Industry</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="website" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.website} onChange={(e) => handleInputChange('personalInfo', 'website', e.target.value)} />
              <label htmlFor="website" className={styles.floatingLabel}>Company Website (Optional)</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="linkedin" className={styles.floatingInput} placeholder=" "
                value={formData.personalInfo.linkedin} onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)} />
              <label htmlFor="linkedin" className={styles.floatingLabel}>LinkedIn Profile (Optional)</label>
            </div>
            
            <div className={styles.formGroup}>
              <label className={styles.staticLabel}>Preferred Communication</label>
              <CustomSelect 
                value={formData.personalInfo.preferredComm} 
                onChange={(val) => handleInputChange('personalInfo', 'preferredComm', val)}
                options={[
                  { label: "Email", value: "Email", icon: <Mail size={16} /> },
                  { label: "WhatsApp", value: "WhatsApp", icon: <MessageCircle size={16} /> },
                  { label: "Phone Call", value: "Phone Call", icon: <Phone size={16} /> },
                  { label: "Google Meet", value: "Google Meet", icon: <Video size={16} /> }
                ]}
              />
            </div>
          </div>
        )}

        {/* Step 2: About Business */}
        {currentStep === 2 && (
          <div className={styles.grid}>
            <div className={styles.formGroup}>
              <input type="text" id="category" className={styles.floatingInput} placeholder=" "
                value={formData.businessInfo.category} onChange={(e) => handleInputChange('businessInfo', 'category', e.target.value)} />
              <label htmlFor="category" className={styles.floatingLabel}>Business Category</label>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.staticLabel}>Company Size</label>
              <CustomSelect 
                value={formData.businessInfo.size} 
                onChange={(val) => handleInputChange('businessInfo', 'size', val)}
                placeholder="Select Size"
                options={[
                  { label: "Startup", value: "Startup", icon: <Briefcase size={16} /> },
                  { label: "Small Business", value: "Small Business", icon: <Store size={16} /> },
                  { label: "Medium Business", value: "Medium Business", icon: <Building2 size={16} /> },
                  { label: "Enterprise", value: "Enterprise", icon: <Factory size={16} /> }
                ]}
              />
            </div>
            <div className={styles.formGroup}>
              <input type="number" id="years" className={styles.floatingInput} placeholder=" "
                value={formData.businessInfo.years} onChange={(e) => handleInputChange('businessInfo', 'years', e.target.value)} />
              <label htmlFor="years" className={styles.floatingLabel}>Years in Business</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="existingSoftware" className={styles.floatingInput} placeholder=" "
                value={formData.businessInfo.existingSoftware} onChange={(e) => handleInputChange('businessInfo', 'existingSoftware', e.target.value)} />
              <label htmlFor="existingSoftware" className={styles.floatingLabel}>Existing Software (if any)</label>
            </div>
            
            <div className={styles.formGroup} style={{gridColumn: '1 / -1'}}>
              <textarea id="challenges" className={`${styles.floatingInput} ${styles.textarea}`} placeholder=" "
                value={formData.businessInfo.challenges} onChange={(e) => handleInputChange('businessInfo', 'challenges', e.target.value)} />
              <label htmlFor="challenges" className={styles.floatingLabel}>Current Challenges</label>
            </div>
            <div className={styles.formGroup} style={{gridColumn: '1 / -1'}}>
              <textarea id="objectives" className={`${styles.floatingInput} ${styles.textarea}`} placeholder=" "
                value={formData.businessInfo.objectives} onChange={(e) => handleInputChange('businessInfo', 'objectives', e.target.value)} />
              <label htmlFor="objectives" className={styles.floatingLabel}>Business Objectives</label>
            </div>
            
            <div className={styles.formGroup}>
              <input type="text" id="currentWebsite" className={styles.floatingInput} placeholder=" "
                value={formData.businessInfo.currentWebsite} onChange={(e) => handleInputChange('businessInfo', 'currentWebsite', e.target.value)} />
              <label htmlFor="currentWebsite" className={styles.floatingLabel}>Current Website (Optional)</label>
            </div>
            <div className={styles.formGroup}>
              <input type="text" id="currentApp" className={styles.floatingInput} placeholder=" "
                value={formData.businessInfo.currentApp} onChange={(e) => handleInputChange('businessInfo', 'currentApp', e.target.value)} />
              <label htmlFor="currentApp" className={styles.floatingLabel}>Current Mobile App (Optional)</label>
            </div>
          </div>
        )}

        {/* Step 3: What to Build */}
        {currentStep === 3 && (
          <div className={styles.cardsGrid}>
            {[
              { id: 'Business Website', icon: Globe },
              { id: 'Corporate Website', icon: Building2 },
              { id: 'E-Commerce Website', icon: ShoppingCart },
              { id: 'Landing Page', icon: Globe },
              { id: 'Mobile Application', icon: Smartphone },
              { id: 'Web Application', icon: Monitor },
              { id: 'Enterprise Software', icon: Server },
              { id: 'ERP System', icon: Server },
              { id: 'CRM Platform', icon: LayoutDashboard },
              { id: 'Inventory Management', icon: Store },
              { id: 'Warehouse Management', icon: Factory },
              { id: 'HRMS', icon: Building2 },
              { id: 'AI Automation', icon: Cpu },
              { id: 'Dashboard & Analytics', icon: LayoutDashboard },
              { id: 'Custom Software', icon: Code2 },
              { id: 'API Development', icon: Code2 },
            ].map((type) => {
              const Icon = type.icon;
              const isSelected = formData.projectType.includes(type.id);
              return (
                <div 
                  key={type.id}
                  className={`${styles.card} ${isSelected ? styles.selected : ''}`}
                  onClick={() => handleArrayToggle('projectType', type.id)}
                >
                  <Icon className={styles.cardIcon} size={28} />
                  <span className={styles.cardTitle}>{type.id}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Step 4: Details */}
        {currentStep === 4 && (
          <div>
            <div className={styles.formGroup}>
              <textarea id="idea" className={`${styles.floatingInput} ${styles.textarea}`} placeholder=" "
                value={formData.projectDetails.idea} onChange={(e) => handleInputChange('projectDetails', 'idea', e.target.value)} />
              <label htmlFor="idea" className={styles.floatingLabel}>Describe your project idea *</label>
            </div>
            <div className={styles.formGroup}>
              <textarea id="problem" className={`${styles.floatingInput} ${styles.textarea}`} placeholder=" "
                value={formData.projectDetails.problem} onChange={(e) => handleInputChange('projectDetails', 'problem', e.target.value)} />
              <label htmlFor="problem" className={styles.floatingLabel}>What business problem are you trying to solve?</label>
            </div>
            <div className={styles.formGroup}>
              <textarea id="features" className={`${styles.floatingInput} ${styles.textarea}`} placeholder=" "
                value={formData.projectDetails.features} onChange={(e) => handleInputChange('projectDetails', 'features', e.target.value)} />
              <label htmlFor="features" className={styles.floatingLabel}>Main features required</label>
            </div>
            
            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <input type="text" id="targetUsers" className={styles.floatingInput} placeholder=" "
                  value={formData.projectDetails.targetUsers} onChange={(e) => handleInputChange('projectDetails', 'targetUsers', e.target.value)} />
                <label htmlFor="targetUsers" className={styles.floatingLabel}>Target Users</label>
              </div>
              <div className={styles.formGroup}>
                <input type="date" id="launchDate" className={styles.floatingInput} placeholder=" "
                  value={formData.projectDetails.launchDate} onChange={(e) => handleInputChange('projectDetails', 'launchDate', e.target.value)} />
                <label htmlFor="launchDate" className={styles.floatingLabel}>Expected Launch Timeline</label>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.staticLabel}>Priority Level</label>
              <div className={styles.pillsContainer}>
                {['Low', 'Medium', 'High'].map(level => (
                  <div key={level} 
                    className={`${styles.pill} ${formData.projectDetails.priority === level ? styles.selected : ''}`}
                    onClick={() => handleInputChange('projectDetails', 'priority', level)}
                  >
                    {level}
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.sliderContainer}>
              <div className={styles.sliderHeader}>
                <span>Estimated Budget (USD)</span>
                <span>${formData.projectDetails.budget.toLocaleString()}+</span>
              </div>
              <input type="range" min="1000" max="100000" step="1000" className={styles.slider}
                value={formData.projectDetails.budget} onChange={(e) => handleInputChange('projectDetails', 'budget', parseInt(e.target.value))} />
            </div>

            {/* File Upload Placeholder */}
            <div className={styles.fileUploadArea}>
              <div className={styles.uploadBox}>
                <Monitor className={styles.uploadIcon} size={32} />
                <p>Drag and drop documents here, or click to browse</p>
                <span>Upload Requirement Document, Wireframes, Logo, etc.</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Requirements */}
        {currentStep === 5 && (
          <div className={styles.pillsContainer}>
            {[
              'UI/UX Design', 'Brand Identity', 'Logo Design', 'Admin Dashboard', 
              'Customer Portal', 'Employee Portal', 'Analytics', 'Reports', 
              'Authentication', 'Cloud Hosting', 'Maintenance', 'API Integration',
              'Payment Gateway', 'WhatsApp Integration', 'Email Integration', 'SMS Gateway',
              'Push Notifications', 'Multi-language', 'SEO', 'Performance Optimization',
              'Security Audit', 'Training', 'Documentation', 'Ongoing Support'
            ].map((req) => {
              const isSelected = formData.requirements.includes(req);
              return (
                <div key={req} className={`${styles.pill} ${isSelected ? styles.selected : ''}`}
                  onClick={() => handleArrayToggle('requirements', req)}>
                  {req}
                </div>
              );
            })}
          </div>
        )}

        {/* Step 6: Meet Your Tech Partner */}
        {currentStep === 6 && (
          <div className={styles.partnerScreen}>
            <h2 className={styles.partnerTitle}>Why Businesses Trust WolfX Dev</h2>
            <p className={styles.partnerDesc}>
              Before you submit, here's a quick look at who will be reviewing your requirements. Our experienced team has delivered software solutions across multiple industries, helping businesses streamline operations, improve productivity, and accelerate growth.
            </p>
            
            <div className={styles.partnerGrid}>
              <div className={styles.partnerBox}>
                <h3>Our Expertise</h3>
                <ul>
                  <li>Custom Software Development</li>
                  <li>Enterprise Applications</li>
                  <li>Mobile & Web Apps</li>
                  <li>ERP & CRM Systems</li>
                  <li>AI Automation</li>
                  <li>API Integrations</li>
                </ul>
              </div>
              <div className={styles.partnerBox}>
                <h3>Industries We Empower</h3>
                <div className={styles.industryTags}>
                  <span>Jewellery</span><span>Healthcare</span><span>Retail</span>
                  <span>Manufacturing</span><span>Education</span><span>Finance</span>
                  <span>Logistics</span><span>Real Estate</span><span>Startups</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 7: Review */}
        {currentStep === 7 && (
          <div className={styles.reviewContainer}>
            <div className={styles.reviewSection}>
              <div className={styles.reviewHeader}>
                <h3>About You</h3>
                <button className={styles.editBtn} onClick={() => onEditSection(1)}><Edit3 size={16}/> Edit</button>
              </div>
              <div className={styles.reviewGrid}>
                <span className={styles.reviewLabel}>Name:</span><span className={styles.reviewValue}>{formData.personalInfo.fullName}</span>
                <span className={styles.reviewLabel}>Email:</span><span className={styles.reviewValue}>{formData.personalInfo.email}</span>
                {formData.personalInfo.companyName && <><span className={styles.reviewLabel}>Company:</span><span className={styles.reviewValue}>{formData.personalInfo.companyName}</span></>}
                {formData.personalInfo.preferredComm && <><span className={styles.reviewLabel}>Preferred Comm:</span><span className={styles.reviewValue}>{formData.personalInfo.preferredComm}</span></>}
              </div>
            </div>

            <div className={styles.reviewSection}>
              <div className={styles.reviewHeader}>
                <h3>Business Info</h3>
                <button className={styles.editBtn} onClick={() => onEditSection(2)}><Edit3 size={16}/> Edit</button>
              </div>
              <div className={styles.reviewGrid}>
                <span className={styles.reviewLabel}>Category:</span><span className={styles.reviewValue}>{formData.businessInfo.category || 'N/A'}</span>
                <span className={styles.reviewLabel}>Size:</span><span className={styles.reviewValue}>{formData.businessInfo.size || 'N/A'}</span>
              </div>
            </div>

            <div className={styles.reviewSection}>
              <div className={styles.reviewHeader}>
                <h3>Project Specifications</h3>
                <button className={styles.editBtn} onClick={() => onEditSection(3)}><Edit3 size={16}/> Edit</button>
              </div>
              <div className={styles.reviewGrid}>
                <span className={styles.reviewLabel}>Type:</span>
                <span className={styles.reviewValue}>
                  {formData.projectType.length > 0 ? formData.projectType.join(', ') : 'Not specified'}
                </span>
                <span className={styles.reviewLabel}>Budget:</span>
                <span className={styles.reviewValue}>${formData.projectDetails.budget.toLocaleString()}+</span>
                <span className={styles.reviewLabel}>Requirements:</span>
                <span className={styles.reviewValue}>
                  {formData.requirements.length > 0 ? formData.requirements.join(', ') : 'None selected'}
                </span>
              </div>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
}
