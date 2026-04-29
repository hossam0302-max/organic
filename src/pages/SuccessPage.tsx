import React from 'react';
import NavBar from '../components/NavBar';

interface SuccessPageProps {
  onGoHome: () => void;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ onGoHome }) => {
  const requestNumber = 'REQ-' + new Date().getFullYear() + '-' + Math.floor(Math.random() * 90000 + 10000);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <NavBar />

      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-800 mb-2">تم إرسال طلبك بنجاح!</h1>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            تم استلام طلب دعم المزارع العضوية الخاص بك. سيتم مراجعة الطلب من قِبل الجهة المختصة وإشعارك بالنتيجة.
          </p>

          {/* Request Number */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
            <p className="text-green-600 text-xs font-medium mb-1">رقم الطلب</p>
            <p className="text-green-800 text-xl font-bold tracking-wide">{requestNumber}</p>
            <p className="text-green-600 text-xs mt-1">احتفظ بهذا الرقم للمتابعة</p>
          </div>

          {/* Info Steps */}
          <div className="text-right space-y-3 mb-8">
            <h3 className="text-gray-700 font-semibold text-sm">ما الذي سيحدث بعد ذلك؟</h3>
            {[
              { step: '1', text: 'سيتم مراجعة طلبك من قِبل الجهة المختصة في الوزارة', time: 'خلال 24 ساعة' },
              { step: '2', text: 'قد يُطلب منك تقديم معلومات إضافية عبر البريد الإلكتروني أو الجوال', time: 'خلال 48-72 ساعة' },
              { step: '3', text: 'سيتم إشعارك بقرار الطلب عبر البريد الإلكتروني ورسالة SMS', time: 'خلال 5-7 أيام عمل' },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-700">{item.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 text-right">
            <h4 className="text-blue-700 font-semibold text-sm mb-2">للتواصل والاستفسار</h4>
            <div className="space-y-1 text-xs text-blue-600">
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>920003999 - مركز الاتصال الموحد للوزارة</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>support@mewa.gov.sa</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onGoHome}
              className="flex items-center justify-center gap-2 px-8 py-3 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-all duration-200 text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              العودة للرئيسية
            </button>
            <button className="flex items-center justify-center gap-2 px-8 py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold rounded-xl transition-all duration-200 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              طباعة إيصال الطلب
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
