import React, { useState } from 'react';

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

interface Step5Props {
  formData: FormData;
  onSubmit: () => void;
}

const ReviewSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden mb-4">
    <div className="bg-gray-50 border-b border-gray-200 px-5 py-3 flex items-center gap-2">
      <span className="text-green-600">{icon}</span>
      <h3 className="font-bold text-gray-800 text-sm">{title}</h3>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const ReviewRow: React.FC<{ label: string; value: string | null | undefined; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className="flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0">
    <span className="text-sm text-gray-500 font-medium">{label}</span>
    <span className={`text-sm font-semibold ${highlight ? 'text-green-700' : 'text-gray-800'} max-w-xs text-left`}>
      {value || '-'}
    </span>
  </div>
);

const Step5Review: React.FC<Step5Props> = ({ formData, onSubmit }) => {
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = () => {
    if (!confirmed) return;
    onSubmit();
  };

  const maskedIban = formData.iban
    ? formData.iban.substring(0, 4) + '****' + formData.iban.substring(formData.iban.length - 4)
    : '-';

  return (
    <div className="fade-in space-y-4" dir="rtl">
      {/* Header Notice */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
        <div>
          <p className="text-blue-800 text-sm font-semibold">مراجعة الطلب</p>
          <p className="text-blue-600 text-xs mt-1 leading-relaxed">
            يرجى مراجعة جميع البيانات المدخلة بعناية قبل إرسال الطلب. بعد الإرسال لن يمكنك تعديل البيانات. في حال وجود خطأ، يرجى العودة إلى الخطوة المناسبة.
          </p>
        </div>
      </div>

      {/* Section 1: Applicant Data */}
      <ReviewSection
        title="بيانات مقدم الطلب"
        icon={
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        }
      >
        <ReviewRow label="رقم الهوية" value="1021907504" />
        <ReviewRow label="الاسم الرباعي" value="أحمد محمد عبدالله العمري" />
        <ReviewRow label="البريد الإلكتروني" value="ahmed.omari@mewa.gov.sa" />
        <ReviewRow label="رقم التواصل" value="0501234567" />
        <ReviewRow label="العنوان" value="منطقة الرياض / محافظة الرياض" />
      </ReviewSection>

      {/* Section 2: License Data */}
      <ReviewSection
        title="بيانات ترخيص السجل الزراعي"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        }
      >
        <ReviewRow label="رقم ترخيص السجل الزراعي" value={formData.licenseNumber} highlight />
        <ReviewRow label="موقع المزرعة" value={formData.farmLocation} />
        <ReviewRow label="خط الطول" value={formData.longitude} />
        <ReviewRow label="خط العرض" value={formData.latitude} />
        <ReviewRow label="تاريخ بداية الترخيص" value={formData.licenseStartDate} />
        <ReviewRow label="تاريخ نهاية الترخيص" value={formData.licenseEndDate} />
      </ReviewSection>

      {/* Section 3: Request Data */}
      <ReviewSection
        title="بيانات الطلب"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
          </svg>
        }
      >
        <ReviewRow label="وحدة المساحة" value={formData.areaUnit} />
        <ReviewRow label="مساحة المزرعة الكلية" value={`${formData.totalArea} ${formData.areaUnit}`} />
        <ReviewRow label="مساحة المزرعة العضوية" value={`${formData.organicArea} ${formData.areaUnit}`} highlight />
        <ReviewRow label="مساحة الزراعة غير العضوية" value={`${formData.nonOrganicArea} ${formData.areaUnit}`} />
        <ReviewRow label="حاصل على شهادة التوثيق" value={formData.hasCertification} highlight />
        <ReviewRow label="جهة التوثيق" value={formData.certificationBody} />
        <ReviewRow label="رقم تسجيل شعار المنتجات العضوية" value={formData.organicLogoRegNumber} />
        <ReviewRow label="تاريخ البداية" value={formData.certStartDate} />
        <ReviewRow label="تاريخ النهاية" value={formData.certEndDate} />
        <ReviewRow label="رقم الآيبان" value={maskedIban} />
      </ReviewSection>

      {/* Section 4: Agent Data */}
      {formData.agentStatus === 'يوجد وكيل' && (
        <ReviewSection
          title="بيانات الوكيل"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
        >
          <ReviewRow label="اسم الوكيل" value={formData.agentName} highlight />
          <ReviewRow label="رقم الوكالة" value={formData.agentNumber} />
          <ReviewRow label="نوع الوكالة" value={formData.agentType} />
          <ReviewRow label="رقم هوية الطرف الأول" value={formData.party1IdNumber} />
          <ReviewRow label="اسم الطرف الأول" value={formData.party1Name} />
          <ReviewRow label="رقم هوية الطرف الثاني" value={formData.party2IdNumber} />
          <ReviewRow label="اسم الطرف الثاني" value={formData.party2Name} />
          <ReviewRow label="تاريخ إصدار الوكالة" value={formData.agentIssueDate} />
          <ReviewRow label="تاريخ انتهاء الوكالة" value={formData.agentExpiryDate} />
          <ReviewRow label="اسم مُصدر الوكالة" value={formData.agentIssuerName} />
          {formData.agentFile && (
            <ReviewRow label="ملف الوكالة" value={formData.agentFile.name} highlight />
          )}
        </ReviewSection>
      )}

      {/* Confirmation */}
      <div className={`p-4 rounded-xl border-2 transition-all duration-200 ${confirmed ? 'border-green-400 bg-green-50' : 'border-gray-200 bg-white'}`}>
        <label className="flex items-start gap-3 cursor-pointer">
          <div className="relative mt-0.5">
            <div
              onClick={() => setConfirmed(!confirmed)}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 cursor-pointer ${
                confirmed ? 'bg-green-600 border-green-600' : 'bg-white border-gray-400'
              }`}
            >
              {confirmed && (
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
          </div>
          <div>
            <span className="font-medium text-sm text-gray-800">
              أقر بأن جميع البيانات المدخلة صحيحة ودقيقة، وأتحمل المسؤولية القانونية الكاملة عن أي معلومات غير صحيحة.
            </span>
            <p className="text-xs text-gray-500 mt-1">
              وأوافق على شروط وأحكام الخدمة المنصوص عليها في اتفاقية الاستخدام.
            </p>
          </div>
        </label>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center pt-2">
        <button
          onClick={handleSubmit}
          disabled={!confirmed}
          className={`flex items-center gap-3 px-10 py-4 rounded-xl font-bold text-base transition-all duration-200 ${
            confirmed
              ? 'bg-green-700 hover:bg-green-800 text-white shadow-lg hover:shadow-green-500/30'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
          </svg>
          إرسال الطلب
        </button>
      </div>
    </div>
  );
};

export default Step5Review;
