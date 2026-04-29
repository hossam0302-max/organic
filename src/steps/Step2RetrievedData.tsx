import React from 'react';

const ReadonlyField: React.FC<{ label: string; value: string; icon?: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="flex flex-col">
    <label className="text-xs font-medium text-gray-500 mb-1">{label}</label>
    <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700">
      {icon && <span className="text-gray-400">{icon}</span>}
      <span className="font-medium">{value}</span>
    </div>
  </div>
);

const Step2RetrievedData: React.FC = () => {
  const applicantData = {
    idNumber: '1021907504',
    fullName: 'أحمد محمد عبدالله العمري',
    email: 'ahmed.omari@mewa.gov.sa',
    phone: '0501234567',
    address: 'منطقة الرياض / محافظة الرياض',
  };

  return (
    <div className="fade-in" dir="rtl">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Right: Description */}
        <div className="lg:col-span-1">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5 sticky top-4">
            <h3 className="text-green-700 font-bold text-base mb-3 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              البيانات المسترجعة
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              هي البيانات الأساسية التي تتعلق بمقدم الطلب والتي تم استرجاعها من خلال النظام.
            </p>
            <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <p className="text-blue-700 text-xs leading-relaxed">
                  هذه البيانات للعرض فقط ولا يمكن تعديلها. يتم جلبها تلقائياً من نظام نما.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            {/* Section Header */}
            <div className="bg-gray-50 border-b border-gray-200 px-5 py-4">
              <h3 className="text-gray-800 font-bold text-base flex items-center gap-2">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                بيانات مقدم الطلب
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-normal">
                  جلب البيانات من نظام نما
                </span>
              </h3>
            </div>

            <div className="p-5">
              {/* Account Type */}
              <div className="mb-5 p-3 bg-green-50 border border-green-100 rounded-lg flex items-center gap-3">
                <div className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500">فئة الحساب</div>
                  <div className="font-bold text-green-700">أفراد</div>
                </div>
              </div>

              {/* Fields Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ReadonlyField
                  label="رقم هوية مقدم الطلب"
                  value={applicantData.idNumber}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                    </svg>
                  }
                />

                <ReadonlyField
                  label="اسم مقدم الطلب (الاسم الرباعي)"
                  value={applicantData.fullName}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                />

                <ReadonlyField
                  label="البريد الإلكتروني"
                  value={applicantData.email}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  }
                />

                <ReadonlyField
                  label="رقم التواصل"
                  value={applicantData.phone}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  }
                />

                <div className="md:col-span-2">
                  <ReadonlyField
                    label="العنوان (المنطقة / المحافظة)"
                    value={applicantData.address}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    }
                  />
                </div>
              </div>

              {/* Info Note */}
              <div className="mt-5 p-3 bg-amber-50 border border-amber-100 rounded-lg flex items-start gap-2">
                <svg className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <p className="text-amber-700 text-xs leading-relaxed">
                  في حال وجود خطأ في البيانات المعروضة، يرجى التواصل مع الجهة المختصة لتصحيح بياناتك قبل المتابعة.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step2RetrievedData;
