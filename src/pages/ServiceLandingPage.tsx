import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import Breadcrumb from '../components/Breadcrumb';

interface ServiceLandingPageProps {
  onStartService: () => void;
}

const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({ onStartService }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'conditions' | 'documents'>('overview');

  const tabs = [
    { id: 'overview', label: 'نظرة عامة' },
    { id: 'conditions', label: 'الشروط' },
    { id: 'documents', label: 'المستندات المطلوبة' },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <NavBar />

      {/* Page Header */}
      <div style={{ backgroundColor: '#1c2b3a' }} className="text-white py-6 px-6">
        <div className="max-w-screen-xl mx-auto">
          <Breadcrumb
            items={[
              { label: 'الرئيسية' },
              { label: 'دليل الخدمات الإلكترونية' },
              { label: 'طلب دعم المزارع العضوية للمزارعين' },
            ]}
          />

          <div className="flex items-start justify-between mt-3">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="tag-badge text-xs" style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#a8e6c3' }}>
                  خدمات زراعية
                </span>
                <span className="tag-badge text-xs" style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#a8e6c3' }}>
                  خدمات الزراعة العضوية
                </span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                طلب دعم المزارع العضوية للمزارعين
              </h1>
              <p className="text-gray-300 text-sm leading-relaxed max-w-2xl">
                يمكن للمزارعين تحت التحول العضوي التقدم من الدعم الحكومي للمزارع العضوية تحت التحول الإلكتروني.
              </p>
              <div className="flex items-center gap-2 mt-3">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                </svg>
                <span className="text-green-400 text-sm cursor-pointer hover:underline">اتفاقية مستوى الخدمة</span>
                <span className="text-gray-500 mx-2">|</span>
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                </svg>
                <span className="text-green-400 text-sm cursor-pointer hover:underline">خدمات ذات صلة</span>
              </div>
            </div>

            {/* Service Icon & Request Button */}
            <div className="flex flex-col items-end gap-4 mr-0 ml-6">
              {/* Green Plant Icon */}
              <div className="w-20 h-20 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(46, 204, 113, 0.15)', border: '2px solid rgba(46,204,113,0.3)' }}>
                <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              {/* Request Service Button */}
              <button
                onClick={onStartService}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-all duration-200 shadow-lg hover:shadow-green-500/30 text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                </svg>
                طلب الخدمة
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Service Info Bar */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-6 py-3">
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-7 h-7 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <div className="text-gray-400 text-xs">الفئة المستهدفة</div>
                <div className="font-medium text-gray-700">أفراد</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-7 h-7 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <div>
                <div className="text-gray-400 text-xs">لغة الخدمة</div>
                <div className="font-medium text-gray-700">العربية / الإنجليزية</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-7 h-7 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="text-gray-400 text-xs">المدة الزمنية</div>
                <div className="font-medium text-gray-700">5-7 أيام</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-7 h-7 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="text-gray-400 text-xs">مدة التجاوب</div>
                <div className="font-medium text-gray-700">فوري</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-7 h-7 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="text-gray-400 text-xs">رسوم الخدمة</div>
                <div className="font-medium text-gray-700">مجاناً</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-7 h-7 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="text-gray-400 text-xs">منصة تقديم الخدمة</div>
                <div className="font-medium text-green-600 cursor-pointer hover:underline">منصة نما</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto px-6 py-6">
        {/* Tabs */}
        <div className="flex gap-1 border-b border-gray-200 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'text-green-700 border-green-700 bg-green-50/50'
                  : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="fade-in">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-green-700 font-bold text-lg mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                نبذة عن الخدمة
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                تهدف الخدمة إلى تمكين المزارعين (تحت التحول العضوي) من التقدم الإلكتروني لطلب الدعم الحكومي على الممارسات الزراعية العضوية، مما يسهم في تعزيز القطاع الزراعي العضوي في المملكة العربية السعودية وتحقيق الاستدامة الغذائية.
              </p>
              <p className="text-gray-600 leading-relaxed">
                تتيح هذه الخدمة للمزارعين المؤهلين تقديم طلباتهم بطريقة إلكترونية سهلة وآمنة، مع إمكانية متابعة حالة الطلب في أي وقت.
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                  <h3 className="text-green-700 font-semibold mb-2">مزايا الخدمة</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {[
                      'تقديم إلكتروني دون الحاجة للحضور',
                      'متابعة الطلب أون لاين',
                      'حفظ الطلب كمسودة',
                      'إشعارات فورية عبر البريد والجوال',
                      'سرعة في معالجة الطلبات',
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                  <h3 className="text-blue-700 font-semibold mb-2">المستهدفون من الخدمة</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {[
                      'المزارعون السعوديون المسجلون',
                      'أصحاب السجلات الزراعية المعتمدة',
                      'المزارع الحاصلة على شهادة التوثيق العضوي',
                      'المزارع تحت مرحلة التحول العضوي',
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'conditions' && (
          <div className="fade-in">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-green-700 font-bold text-lg mb-4">شروط الخدمة</h2>
              <div className="space-y-3">
                {[
                  'أن يكون مقدم الطلب مزارعاً سعودياً مسجلاً في منصة نما',
                  'أن يمتلك سجلاً زراعياً سارياً ومعتمداً من الوزارة',
                  'أن تكون المزرعة ضمن مناطق التحول العضوي المعتمدة',
                  'الحصول على شهادة التوثيق العضوي أو أن تكون المزرعة تحت مرحلة التحول',
                  'استيفاء جميع متطلبات اتفاقية مستوى الخدمة',
                  'توافر رقم آيبان سعودي صحيح لاستلام الدعم',
                  'عدم وجود موانع قانونية أو نظامية',
                  'التقدم بالطلب خلال الفترة المحددة للخدمة',
                ].map((condition, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                    <div className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{condition}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="fade-in">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-green-700 font-bold text-lg mb-4">المستندات المطلوبة</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-green-50 border-b border-green-100">
                      <th className="text-right py-3 px-4 text-green-700 font-semibold">#</th>
                      <th className="text-right py-3 px-4 text-green-700 font-semibold">المستند</th>
                      <th className="text-right py-3 px-4 text-green-700 font-semibold">الصيغة</th>
                      <th className="text-right py-3 px-4 text-green-700 font-semibold">الحجم</th>
                      <th className="text-right py-3 px-4 text-green-700 font-semibold">الإلزامية</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'شهادة التوثيق العضوي', format: 'PDF, JPG, PNG', size: '10 MB', required: true },
                      { name: 'ملف الوكالة (إن وجدت)', format: 'PDF, JPG, PNG', size: '10 MB', required: false },
                      { name: 'صورة السجل الزراعي', format: 'PDF, JPG, PNG', size: '10 MB', required: true },
                      { name: 'تقرير المساحة المزروعة', format: 'PDF', size: '10 MB', required: false },
                    ].map((doc, i) => (
                      <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4 text-gray-500">{i + 1}</td>
                        <td className="py-3 px-4 text-gray-700 font-medium">{doc.name}</td>
                        <td className="py-3 px-4 text-gray-500">{doc.format}</td>
                        <td className="py-3 px-4 text-gray-500">{doc.size}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${doc.required ? 'bg-red-50 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                            {doc.required ? 'إلزامي' : 'اختياري'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onStartService}
            className="flex items-center gap-3 px-10 py-4 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-all duration-200 shadow-lg hover:shadow-green-500/30 text-base"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
            </svg>
            ابدأ تقديم الطلب
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceLandingPage;
