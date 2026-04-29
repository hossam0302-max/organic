import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import Breadcrumb from '../components/Breadcrumb';
import StepIndicator from '../components/StepIndicator';
import Step1Agreement from '../steps/Step1Agreement';
import Step2RetrievedData from '../steps/Step2RetrievedData';
import Step3RequestData from '../steps/Step3RequestData';
import Step4Attachments from '../steps/Step4Attachments';
import Step5Review from '../steps/Step5Review';

interface ServiceFormPageProps {
  onCancel: () => void;
  onSuccess: () => void;
}

interface FormData {
  licenseNumber: string;
  farmLocation: string;
  longitude: string;
  latitude: string;
  licenseStartDate: string;
  licenseEndDate: string;
  areaUnit: string;
  totalArea: string;
  organicArea: string;
  nonOrganicArea: string;
  hasCertification: string;
  certificationBody: string;
  organicLogoRegNumber: string;
  certStartDate: string;
  certEndDate: string;
  iban: string;
  ibanConfirm: string;
  agentStatus: string;
  agentName: string;
  agentNumber: string;
  agentType: string;
  party1IdNumber: string;
  party1Name: string;
  party2IdNumber: string;
  party2Name: string;
  agentIssueDate: string;
  agentExpiryDate: string;
  agentIssuerName: string;
  agentFile: File | null;
}

const steps = [
  { id: 1, label: 'اتفاقية الاستخدام' },
  { id: 2, label: 'البيانات المسترجعة' },
  { id: 3, label: 'بيانات الطلب' },
  { id: 4, label: 'مرفقات الطلب' },
  { id: 5, label: 'مراجعة الطلب' },
];

const ServiceFormPage: React.FC<ServiceFormPageProps> = ({ onCancel, onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [agreed, setAgreed] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedDraft, setSavedDraft] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    licenseNumber: '',
    farmLocation: '',
    longitude: '',
    latitude: '',
    licenseStartDate: '',
    licenseEndDate: '',
    areaUnit: 'متر مربع',
    totalArea: '',
    organicArea: '0',
    nonOrganicArea: '0',
    hasCertification: '',
    certificationBody: '',
    organicLogoRegNumber: '',
    certStartDate: '',
    certEndDate: '',
    iban: 'SA',
    ibanConfirm: 'SA',
    agentStatus: '',
    agentName: '',
    agentNumber: '',
    agentType: '',
    party1IdNumber: '',
    party1Name: '',
    party2IdNumber: '',
    party2Name: '',
    agentIssueDate: '',
    agentExpiryDate: '',
    agentIssuerName: '',
    agentFile: null,
  });

  const canGoNext = () => {
    if (currentStep === 1) return agreed;
    return true;
  };

  const handleNext = () => {
    if (canGoNext() && currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSavedDraft(true);
      setTimeout(() => setSavedDraft(false), 3000);
    }, 1500);
  };

  const handleSubmit = () => {
    onSuccess();
  };

  const currentStepInfo = steps.find((s) => s.id === currentStep);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <NavBar />

      {/* Page Header */}
      <div style={{ backgroundColor: '#1c2b3a' }} className="text-white py-4 px-6">
        <div className="max-w-screen-xl mx-auto">
          <Breadcrumb
            items={[
              { label: 'الرئيسية', onClick: onCancel },
              { label: 'دليل الخدمات الإلكترونية', onClick: onCancel },
              { label: 'طلب دعم المزارع العضوية للمزارعين', onClick: onCancel },
            ]}
          />
          <div className="flex items-center justify-between mt-2">
            <div>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#a8e6c3' }}>
                  خدمات زراعية
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#a8e6c3' }}>
                  خدمات الزراعة العضوية
                </span>
              </div>
              <h1 className="text-xl font-bold text-white">طلب دعم المزارع العضوية للمزارعين</h1>
            </div>
            <div className="flex items-center gap-3">
              {/* Print & Bookmark buttons */}
              <button className="p-2 text-gray-400 hover:text-white transition-colors" title="طباعة">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
              </button>
              <button className="p-2 text-gray-400 hover:text-white transition-colors" title="حفظ">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm rounded-lg transition-colors border border-white/20">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
                </svg>
                عرض بطاقة الخدمة
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Step Indicator */}
      <StepIndicator steps={steps} currentStep={currentStep} totalSteps={steps.length} />

      {/* Current Step Label */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-screen-xl mx-auto px-6 py-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            <span className="text-sm font-medium text-green-700">{currentStepInfo?.label}</span>
            <div className="flex-1 h-px bg-green-100"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto px-6 py-6">
        {currentStep === 1 && <Step1Agreement agreed={agreed} setAgreed={setAgreed} />}
        {currentStep === 2 && <Step2RetrievedData />}
        {currentStep === 3 && <Step3RequestData formData={formData} setFormData={setFormData} />}
        {currentStep === 4 && <Step4Attachments />}
        {currentStep === 5 && <Step5Review formData={formData} onSubmit={handleSubmit} />}
      </div>

      {/* Saved Draft Toast */}
      {savedDraft && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 fade-in">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-sm font-medium">تم حفظ المسودة بنجاح</span>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="max-w-screen-xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left: Cancel */}
            <button
              onClick={() => setShowCancelModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 text-red-600 bg-white border border-red-200 hover:bg-red-50 rounded-xl text-sm font-medium transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              إلغاء الطلب
            </button>

            {/* Center: Save Draft (shown from step 2+) */}
            {currentStep >= 2 && currentStep < 5 && (
              <button
                onClick={handleSaveDraft}
                disabled={isSaving}
                className="flex items-center gap-2 px-5 py-2.5 text-gray-600 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl text-sm font-medium transition-colors"
              >
                {isSaving ? (
                  <>
                    <svg className="w-4 h-4 animate-spin text-gray-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    جاري الحفظ...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                    حفظ كمسودة
                  </>
                )}
              </button>
            )}

            {/* Right: Navigation Buttons */}
            <div className="flex items-center gap-3">
              {/* Previous */}
              {currentStep > 1 && (
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-2 px-6 py-2.5 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl text-sm font-semibold transition-colors"
                >
                  السابق
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              )}

              {/* Next (not shown on last step) */}
              {currentStep < steps.length && (
                <button
                  onClick={handleNext}
                  disabled={!canGoNext()}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    canGoNext()
                      ? 'bg-green-700 hover:bg-green-800 text-white shadow-md hover:shadow-green-500/30'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  التالي
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 fade-in" dir="rtl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-gray-800 font-bold text-lg">تأكيد إلغاء الطلب</h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              هل أنت متأكد من رغبتك في إلغاء الطلب؟ سيتم فقدان جميع البيانات المدخلة ولن يمكن استرجاعها.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => { setShowCancelModal(false); onCancel(); }}
                className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-sm transition-colors"
              >
                نعم، إلغاء الطلب
              </button>
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-sm transition-colors"
              >
                لا، متابعة الطلب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceFormPage;
