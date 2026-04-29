import React from 'react';

interface Step1Props {
  agreed: boolean;
  setAgreed: (val: boolean) => void;
}

const Step1Agreement: React.FC<Step1Props> = ({ agreed, setAgreed }) => {
  return (
    <div className="fade-in" dir="rtl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Right: Description */}
        <div className="lg:col-span-1">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <h3 className="text-green-700 font-bold text-base mb-3 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
              </svg>
              اتفاقية الاستخدام
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              توضح الاتفاقية الشروط والأحكام الأساسية التي تحكم الخدمة والتطلبات اللازمة للتقديم على الخدمة والحصول عليها وتطلب الالتزام بهذه الاتفاقية.
            </p>
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-green-700">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>شروط واضحة وشفافة</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-green-700">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>حماية خصوصية البيانات</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-green-700">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>التزام باللوائح النظامية</span>
              </div>
            </div>
          </div>
        </div>

        {/* Left: Terms */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
            {/* Header */}
            <div className="bg-gray-50 border-b border-gray-200 px-5 py-4 rounded-t-xl">
              <h3 className="text-gray-800 font-bold text-base flex items-center gap-2">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                الشروط والأحكام العامة
              </h3>
            </div>

            {/* Terms Content */}
            <div className="p-5 max-h-80 overflow-y-auto">
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">أولاً: تعريفات</h4>
                  <p>تُعد هذه الاتفاقية بين مقدم الطلب (المزارع) ووزارة البيئة والمياه والزراعة من خلال منصة نما الإلكترونية. تشمل هذه الاتفاقية جميع الشروط والأحكام المتعلقة بخدمة طلب دعم المزارع العضوية للمزارعين.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">ثانياً: شروط التأهل</h4>
                  <ul className="list-disc list-inside space-y-1.5 text-gray-600">
                    <li>يجب أن يكون مقدم الطلب مواطناً سعودياً ومزارعاً مسجلاً في أنظمة الوزارة.</li>
                    <li>يشترط أن يمتلك مقدم الطلب سجلاً زراعياً سارياً وصالحاً.</li>
                    <li>يجب أن تكون المزرعة مؤهلة لبرنامج الزراعة العضوية وفق معايير الوزارة.</li>
                    <li>على المزارع أن يلتزم بجميع ممارسات الزراعة العضوية المعتمدة.</li>
                    <li>يجب تقديم جميع المستندات المطلوبة بشكل واضح وكامل.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">ثالثاً: التزامات مقدم الطلب</h4>
                  <ul className="list-disc list-inside space-y-1.5 text-gray-600">
                    <li>تقديم معلومات صحيحة ودقيقة في جميع حقول الطلب.</li>
                    <li>الإفصاح عن جميع البيانات المتعلقة بالمزرعة والمساحات الزراعية.</li>
                    <li>الالتزام بعدم تقديم معلومات مضللة أو مزورة تحت طائلة المساءلة القانونية.</li>
                    <li>الإبلاغ عن أي تغييرات تطرأ على بيانات المزرعة أو ملكيتها.</li>
                    <li>استخدام مبلغ الدعم في الأغراض الزراعية العضوية المحددة.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">رابعاً: إجراءات المراجعة والموافقة</h4>
                  <p>تحتفظ وزارة البيئة والمياه والزراعة بحق مراجعة جميع الطلبات المقدمة والتحقق من صحة المعلومات والمستندات المرفقة. يحق للوزارة طلب معلومات إضافية أو إجراء زيارات ميدانية للتحقق من مطابقة الواقع لما هو مقدم في الطلب.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">خامساً: الخصوصية وحماية البيانات</h4>
                  <p>تلتزم الوزارة بحماية البيانات الشخصية لمقدمي الطلبات وعدم مشاركتها مع أطراف ثالثة إلا بموجب أحكام نظامية أو قانونية ملزمة، وذلك وفقاً لنظام حماية البيانات الشخصية في المملكة العربية السعودية.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">سادساً: استرداد الدعم</h4>
                  <p>في حالة ثبوت تقديم معلومات غير صحيحة أو مخالفة شروط الاتفاقية، يحق للوزارة استرداد مبلغ الدعم كاملاً مع اتخاذ الإجراءات القانونية اللازمة.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">سابعاً: التعديلات</h4>
                  <p>تحتفظ الوزارة بالحق في تعديل هذه الشروط والأحكام في أي وقت، وسيتم إخطار المستخدمين بأي تغييرات جوهرية عبر قنوات التواصل المعتمدة.</p>
                </div>
              </div>
            </div>

            {/* Agreement Checkbox */}
            <div className={`mx-5 mb-5 mt-2 p-4 rounded-lg border-2 transition-all duration-200 ${agreed ? 'border-green-400 bg-green-50' : 'border-red-200 bg-red-50'}`}>
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="sr-only"
                  />
                  <div
                    onClick={() => setAgreed(!agreed)}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 cursor-pointer ${
                      agreed ? 'bg-green-600 border-green-600' : 'bg-white border-gray-400'
                    }`}
                  >
                    {agreed && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className={`font-medium text-sm ${agreed ? 'text-green-700' : 'text-red-600'}`}>
                  يجب الموافقة على الشروط والأحكام
                  <span className="text-red-500 mr-1">*</span>
                </span>
              </label>
              {!agreed && (
                <p className="text-red-500 text-xs mt-1 mr-8">يرجى الموافقة على الشروط والأحكام للمتابعة</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step1Agreement;
