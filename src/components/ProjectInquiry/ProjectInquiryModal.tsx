import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Shield, Zap, Code } from 'lucide-react';
import styles from './ProjectInquiryModal.module.css';
import { useProjectInquiry } from '../../context/ProjectInquiryContext';
import Steps from './Steps';

// Initial state matching the expanded form structure
const initialFormData = {
  personalInfo: {
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    whatsapp: '',
    jobTitle: '',
    country: '',
    city: '',
    industry: '',
    website: '',
    linkedin: '',
    preferredComm: 'Email',
  },
  businessInfo: {
    category: '',
    size: '',
    years: '',
    challenges: '',
    objectives: '',
    existingSoftware: '',
    currentWebsite: '',
    currentApp: '',
  },
  projectType: [] as string[],
  projectDetails: {
    idea: '',
    problem: '',
    targetUsers: '',
    features: '',
    launchDate: '',
    budget: 10000,
    priority: '',
  },
  requirements: [] as string[],
};

export type FormData = typeof initialFormData;

export default function ProjectInquiryModal() {
  const { isOpen, closeModal } = useProjectInquiry();
  // 0 = Welcome, 1-5 = Forms, 6 = Meet Partner, 7 = Review
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalSteps = 7; // excluding welcome (0) and success

  // Load auto-saved data on mount
  useEffect(() => {
    if (isOpen) {
      const savedData = localStorage.getItem('projectInquiryDraftEnhanced');
      if (savedData) {
        try {
          setFormData(JSON.parse(savedData));
        } catch (e) {
          console.error('Failed to parse saved form data', e);
        }
      }
      setCurrentStep(0);
      setIsSuccess(false);
    }
  }, [isOpen]);

  // Auto-save on data change
  useEffect(() => {
    if (isOpen && !isSuccess) {
      localStorage.setItem('projectInquiryDraftEnhanced', JSON.stringify(formData));
    }
  }, [formData, isOpen, isSuccess]);

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
    // Clear draft
    localStorage.removeItem('projectInquiryDraftEnhanced');
  };

  const updateFormData = (section: keyof FormData, data: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: typeof data === 'function' ? data(prev[section]) : data,
    }));
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.personalInfo.fullName && formData.personalInfo.email;
      case 3:
        return formData.projectType.length > 0;
      case 4:
        return formData.projectDetails.idea.length > 10;
      default:
        return true;
    }
  };

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <motion.div
            className={styles.modal}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <button className={styles.closeButton} onClick={closeModal} aria-label="Close">
              <X size={20} />
            </button>

            {/* Left Panel - Premium Visuals */}
            <div className={styles.leftPanel}>
              <img 
                src="/src/assets/project-inquiry-illustration.png" 
                alt="Software Development Workspace" 
                className={styles.illustration}
              />
              <div className={styles.leftContent}>
                <div>
                  <h2>Let's Build Something Extraordinary</h2>
                  <p>Partner with us to transform your vision into a scalable, high-performance digital reality.</p>
                </div>

                <div className={styles.featuresList}>
                  <div className={styles.featureItem}>
                    <CheckCircle2 size={24} className={styles.featureIcon} />
                    <span>Tailored architecture & design</span>
                  </div>
                  <div className={styles.featureItem}>
                    <Shield size={24} className={styles.featureIcon} />
                    <span>Enterprise-grade security</span>
                  </div>
                  <div className={styles.featureItem}>
                    <Zap size={24} className={styles.featureIcon} />
                    <span>High-performance & scalable</span>
                  </div>
                  <div className={styles.featureItem}>
                    <Code size={24} className={styles.featureIcon} />
                    <span>Clean, maintainable code</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Form */}
            <div className={styles.rightPanel}>
              <div className={styles.rightPanelInner}>
                
                {/* Progress Header */}
                {!isSuccess && currentStep > 0 && currentStep < 7 && (
                  <div className={styles.progressHeader}>
                    <div className={styles.progressHeaderInfo}>
                      <span className={styles.stepTitle}>
                        {currentStep === 1 && "About You"}
                        {currentStep === 2 && "About Your Business"}
                        {currentStep === 3 && "What to Build"}
                        {currentStep === 4 && "Project Details"}
                        {currentStep === 5 && "Additional Requirements"}
                        {currentStep === 6 && "Meet Your Tech Partner"}
                      </span>
                      <span className={styles.stepCounter}>
                        Step {currentStep} of 6
                      </span>
                    </div>
                    <div className={styles.progressBarContainer}>
                      <motion.div 
                        className={styles.progressBar}
                        initial={{ width: 0 }}
                        animate={{ width: `${(currentStep / 6) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}
                
                {!isSuccess && currentStep === 7 && (
                  <div className={styles.progressHeader}>
                    <span className={styles.stepTitle}>Review & Submit</span>
                  </div>
                )}

                {/* Form Content Area */}
                <Steps 
                  currentStep={currentStep} 
                  formData={formData} 
                  updateFormData={updateFormData}
                  isSuccess={isSuccess}
                  onEditSection={(stepNum) => setCurrentStep(stepNum)}
                  closeModal={closeModal}
                />

                {/* Navigation Actions */}
                {!isSuccess && (
                  <div className={styles.formActions}>
                    {currentStep > 0 ? (
                      <button className={styles.btnBack} onClick={handleBack}>
                        Back
                      </button>
                    ) : (
                      <div></div> // Placeholder for flex layout on Welcome screen
                    )}

                    {currentStep === 0 ? (
                      <button className={styles.btnNext} onClick={handleNext}>
                        Start My Project
                      </button>
                    ) : currentStep < totalSteps ? (
                      <button 
                        className={styles.btnNext} 
                        onClick={handleNext}
                        disabled={!isStepValid()}
                      >
                        {currentStep === 6 ? 'Continue to Review' : 'Next Step'}
                      </button>
                    ) : (
                      <button 
                        className={styles.btnSubmit} 
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Submitting...' : 'Request Free Consultation'}
                      </button>
                    )}
                  </div>
                )}

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
