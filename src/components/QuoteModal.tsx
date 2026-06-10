import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronRight,
  ChevronLeft,
  Calendar,
  CheckCircle,
  Truck,
  DollarSign,
  AlertCircle,
  Send,
  Wrench,
  Car
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { QuoteRequest } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export default function QuoteModal({ isOpen, onClose, preselectedService }: QuoteModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [formValues, setFormValues] = useState<QuoteRequest>({
    fullName: '',
    phone: '',
    email: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '',
    serviceRequested: '',
    additionalDetails: ''
  });

  // Track service selected originally or updated
  useEffect(() => {
    if (preselectedService) {
      setFormValues(prev => ({ ...prev, serviceRequested: preselectedService }));
    }
  }, [preselectedService]);

  const serviceCategories = [
    { title: 'Auto Repair', estRange: '$85 - $400' },
    { title: 'Oil Change', estRange: '$59 - $125' },
    { title: 'Brake Repair', estRange: '$149 - $350' },
    { title: 'Engine Diagnostics', estRange: '$89 (Refundable)' },
    { title: 'Engine Repair', estRange: 'Custom Quote' },
    { title: 'Transmission Service', estRange: '$180 - $450' },
    { title: 'Tire Service', estRange: '$25 - $150' },
    { title: 'Wheel Alignment', estRange: '$99 - $150' },
    { title: 'Battery Service', estRange: '$129 - $250' },
    { title: 'A/C Repair', estRange: '$120 - $350' }
  ];

  const vehicleYears = Array.from({ length: 27 }, (_, i) => String(2026 - i));
  const popularMakes = ['Honda', 'Toyota', 'Ford', 'Chevrolet', 'Dodge', 'Hyundai', 'Nissan', 'GMC', 'Subaru', 'BMW', 'Other'];

  const handleFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
    if (validationError) setValidationError(null);
  };

  const handleServiceSelect = (title: string) => {
    setFormValues(prev => ({ ...prev, serviceRequested: title }));
    if (validationError) setValidationError(null);
  };

  const validateStep = (step: number) => {
    if (step === 1) {
      if (!formValues.serviceRequested) {
        setValidationError('Please select a service category before proceeding.');
        return false;
      }
    } else if (step === 2) {
      if (!formValues.vehicleMake || !formValues.vehicleModel || !formValues.vehicleYear) {
        setValidationError('Please specify your car Year, Make, and Model.');
        return false;
      }
    } else if (step === 3) {
      if (!formValues.fullName.trim() || !formValues.phone.trim()) {
        setValidationError('Please enter your Name and Phone Number (required).');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setValidationError(null);
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setValidationError(null);
    setCurrentStep(prev => prev - 1);
  };

  const triggerQuoteDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDone(true);
    }, 1500);
  };

  const handleResetAndClose = () => {
    setCurrentStep(1);
    setIsDone(false);
    setValidationError(null);
    setFormValues({
      fullName: '',
      phone: '',
      email: '',
      vehicleMake: '',
      vehicleModel: '',
      vehicleYear: '',
      serviceRequested: '',
      additionalDetails: ''
    });
    onClose();
  };

  const getEstimatedCostRange = () => {
    const match = serviceCategories.find(s => s.title === formValues.serviceRequested);
    return match ? match.estRange : '$85 - $250';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Blur backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
          ></motion.div>

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative z-10 border border-gray-100"
          >
            {/* Modal Header Panel */}
            <div className="bg-brand-dark p-5 text-white flex justify-between items-center border-b border-gray-800">
              <div className="flex items-center gap-2">
                <Wrench size={18} className="text-brand-red rotate-45" />
                <div>
                  <h3 className="text-base font-display font-black leading-none uppercase tracking-wide">
                    Quote &amp; Estimate Calculator
                  </h3>
                  {!isDone && (
                    <p className="text-[10px] text-gray-400 mt-1 leading-none">
                      Step {currentStep} of 4 &bull; Accurate Niagara Local Pricing
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={handleResetAndClose}
                className="text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 p-1.5 rounded-lg transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X size={16} />
              </button>
            </div>

            {/* Step Progress Bar Indicators */}
            {!isDone && (
              <div className="bg-gray-100 h-1.5 w-full flex">
                {[1, 2, 3, 4].map((stepNumber) => (
                  <div
                    key={stepNumber}
                    className={`h-full flex-1 transition-all duration-300 ${
                      currentStep >= stepNumber ? 'bg-brand-red' : 'bg-gray-200'
                    }`}
                  ></div>
                ))}
              </div>
            )}

            {/* Form & Dialog Area */}
            <div className="p-6">
              
              {isDone ? (
                /* Success screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-5"
                >
                  <div className="w-14 h-14 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle size={30} />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-lg font-display font-black text-brand-dark">
                      Estimate Dispatched Successfully!
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
                      Thank you, <strong>{formValues.fullName}</strong>. We compiled your diagnostic rate request for the{' '}
                      <strong>{formValues.vehicleYear} {formValues.vehicleMake} {formValues.vehicleModel}</strong>.
                    </p>
                  </div>

                  <div className="bg-brand-blue/60 border border-brand-blue/80 rounded-xl p-4 max-w-sm mx-auto space-y-2 text-left">
                    <p className="text-xs font-bold text-brand-dark flex justify-between">
                      <span>Category:</span>
                      <span className="text-brand-red">{formValues.serviceRequested}</span>
                    </p>
                    <p className="text-xs font-bold text-brand-dark flex justify-between">
                      <span>Base Labor Estimate:</span>
                      <span className="text-brand-red">{getEstimatedCostRange()}</span>
                    </p>
                    <p className="text-[10px] text-gray-500 text-center border-t border-brand-blue/80 pt-2 mt-2 leading-relaxed">
                      *Note: Final parts pricing and direct mechanic scope depends on on-site inspection.
                    </p>
                  </div>

                  <p className="text-xs text-gray-500">
                    Our local Niagara Falls team is prioritizing this query. A technician will call{' '}
                    <strong className="text-brand-dark">{formValues.phone}</strong> shortly to lock in your appointment.
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={handleResetAndClose}
                      className="bg-brand-dark hover:bg-brand-dark/90 text-white font-bold text-xs py-2.5 px-6 rounded-lg transition-colors cursor-pointer"
                    >
                      Return to Website
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Interactive Forms */
                <div>
                  {validationError && (
                    <div className="mb-4 bg-red-50 border border-red-200 p-2.5 rounded-lg flex items-center gap-2 text-xs text-red-600">
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  {currentStep === 1 && (
                    /* Step 1: Select Service Category */
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        Select Servicing Category <span className="text-brand-red">*</span>
                      </h4>
                      <p className="text-xs text-gray-500">
                        Choose the primary service you require. We load custom estimations dynamically.
                      </p>

                      <div className="grid grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                        {serviceCategories.map((cat) => {
                          const isMatch = formValues.serviceRequested === cat.title;
                          return (
                            <button
                              key={cat.title}
                              type="button"
                              onClick={() => handleServiceSelect(cat.title)}
                              className={`p-3 text-left border rounded-lg transition-all text-xs group cursor-pointer ${
                                isMatch
                                  ? 'bg-brand-red text-white border-brand-red shadow-sm'
                                  : 'bg-gray-50 text-brand-dark border-gray-100 hover:bg-brand-blue/30'
                              }`}
                            >
                              <p className={`font-semibold group-hover:text-brand-red transition-colors ${isMatch ? '!text-white' : ''}`}>
                                {cat.title}
                              </p>
                              <p className={`text-[10px] mt-0.5 ${isMatch ? 'text-white/80' : 'text-gray-400'}`}>
                                Base range: {cat.estRange}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    /* Step 2: Car Specs */
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        Tell us about your Vehicle <span className="text-brand-red">*</span>
                      </h4>
                      <p className="text-xs text-gray-500">
                        Knowing your vehicle specs assures our parts department cross check exact parts.
                      </p>

                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[11px] font-bold text-gray-400 uppercase">Make / Builder</label>
                            <select
                              name="vehicleMake"
                              value={formValues.vehicleMake}
                              onChange={handleFieldChange}
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs outline-hidden focus:ring-1 focus:ring-brand-red"
                            >
                              <option value="">Select Make</option>
                              {popularMakes.map(make => (
                                <option key={make} value={make}>{make}</option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[11px] font-bold text-gray-400 uppercase">Year</label>
                            <select
                              name="vehicleYear"
                              value={formValues.vehicleYear}
                              onChange={handleFieldChange}
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs outline-hidden focus:ring-1 focus:ring-brand-red"
                            >
                              <option value="">Select Year</option>
                              {vehicleYears.map(year => (
                                <option key={year} value={year}>{year}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-gray-400 uppercase">Model Specification</label>
                          <input
                            type="text"
                            name="vehicleModel"
                            value={formValues.vehicleModel}
                            onChange={handleFieldChange}
                            placeholder="e.g. Civic LX, RAV4, F-150"
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-hidden focus:ring-1 focus:ring-brand-red"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 3 && (
                    /* Step 3: Contact Details */
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        Who should we contact? <span className="text-brand-red">*</span>
                      </h4>
                      <p className="text-xs text-gray-500">
                        In order to prioritize your estimate breakdown, enter coordinates where we can dispatch info.
                      </p>

                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-gray-400 uppercase">Full Name</label>
                          <input
                            type="text"
                            name="fullName"
                            value={formValues.fullName}
                            onChange={handleFieldChange}
                            placeholder="John Doe"
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-hidden focus:ring-1 focus:ring-brand-red"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[11px] font-bold text-gray-400 uppercase">Phone Number</label>
                            <input
                              type="tel"
                              name="phone"
                              value={formValues.phone}
                              onChange={handleFieldChange}
                              placeholder="+1-905-555-5555"
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-hidden focus:ring-1 focus:ring-brand-red"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[11px] font-bold text-gray-400 uppercase">Email Address</label>
                            <input
                              type="email"
                              name="email"
                              value={formValues.email}
                              onChange={handleFieldChange}
                              placeholder="john@example.com"
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-xs outline-hidden focus:ring-1 focus:ring-brand-red"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-gray-400 uppercase">Ailments, noises or requirements</label>
                          <textarea
                            name="additionalDetails"
                            rows={3}
                            value={formValues.additionalDetails}
                            onChange={handleFieldChange}
                            placeholder="Tell us about the noises, diagnostic warnings, check-engine light colors, etc. (optional)"
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs focus:ring-1 focus:ring-brand-red outline-hidden resize-none"
                          ></textarea>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 4 && (
                    /* Step 4: Estimation Summary Review & Submission block */
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        Review Estimate Calculation Summary
                      </h4>

                      <div className="space-y-3 bg-gray-50 p-4 border border-gray-100 rounded-xl max-w-md mx-auto">
                        <div className="flex justify-between pb-2 border-b border-gray-200 text-xs">
                          <span className="text-gray-400">Selected Service:</span>
                          <span className="font-bold text-brand-dark">{formValues.serviceRequested}</span>
                        </div>
                        <div className="flex justify-between pb-2 border-b border-gray-200 text-xs">
                          <span className="text-gray-400">Your Vehicle:</span>
                          <span className="font-bold text-brand-dark truncate max-w-[250px]">
                            {formValues.vehicleYear} {formValues.vehicleMake} {formValues.vehicleModel}
                          </span>
                        </div>
                        <div className="flex justify-between pb-2 border-b border-gray-200 text-xs">
                          <span className="text-gray-400">Primary Contact:</span>
                          <span className="font-bold text-brand-dark">
                            {formValues.fullName} ({formValues.phone})
                          </span>
                        </div>
                        <div className="flex justify-between text-xs pt-1">
                          <span className="text-brand-red font-semibold uppercase tracking-wider">Labor Cost Estimates:</span>
                          <span className="font-extrabold text-brand-red text-sm">{getEstimatedCostRange()}</span>
                        </div>
                      </div>

                      <div className="text-center">
                        <p className="text-[10px] text-gray-400 leading-normal max-w-sm mx-auto">
                          Clicking submit will log your service inquiry into the WM Auto dispatch workstation. A custom technician response is prepared immediately.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Navigation Footer */}
                  <div className="flex justify-between items-center pt-6 mt-6 border-t border-gray-100">
                    {currentStep > 1 ? (
                      <button
                        type="button"
                        onClick={prevStep}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs py-2.5 px-4 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <ChevronLeft size={14} />
                        <span>Back</span>
                      </button>
                    ) : (
                      <div></div>
                    )}

                    {currentStep < 4 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="bg-brand-red hover:bg-brand-red-hover text-white font-bold text-xs py-2.5 px-5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors ml-auto"
                      >
                        <span>Configure Next</span>
                        <ChevronRight size={14} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={triggerQuoteDispatch}
                        disabled={isSubmitting}
                        className="bg-brand-red hover:bg-brand-red-hover disabled:bg-red-400 text-white font-bold text-xs py-2.5 px-6 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors ml-auto shadow-md shadow-brand-red/10"
                      >
                        <span>{isSubmitting ? 'Submitting Details...' : 'Submit Quote Request'}</span>
                        <Send size={12} className={isSubmitting ? 'animate-bounce' : ''} />
                      </button>
                    )}
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
