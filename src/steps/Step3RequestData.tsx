import React, { useState, useEffect } from 'react';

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

const licenseData: Record<string, { location: string; longitude: string; latitude: string; startDate: string; endDate: string; totalArea: number; unit: string }> = {
  '24/02/014901/164': {
    location: 'منطقة الرياض / محافظة الرياض',
    longitude: '46.7219',
    latitude: '24.6877',
    startDate: '2024/02/12',
    endDate: '2027/03/12',
    totalArea: 50000,
    unit: 'متر مربع',
  },
  '14/01/023400/091': {
    location: 'منطقة مكة المكرمة / محافظة جدة',
    longitude: '39.1925',
    latitude: '21.4858',
    startDate: '2023/05/01',
    endDate: '2026/04/30',
    totalArea: 30000,
    unit: 'متر مربع',
  },
  '13/03/011200/055': {
    location: 'منطقة المدينة المنورة / محافظة المدينة',
    longitude: '39.6142',
    latitude: '24.4686',
    startDate: '2022/11/15',
    endDate: '2025/11/14',
    totalArea: 80000,
    unit: 'هكتار',
  },
};

const agentData: Record<string, { number: string; type: string; party1Id: string; party1Name: string; party2Id: string; party2Name: string; issueDate: string; expiryDate: string; issuerName: string }> = {
  'خالد إبراهيم عبدالله الصبار': {
    number: '45399571',
    type: 'أفراد',
    party1Id: '1061153027',
    party1Name: 'الأمير منصور بن متعب بن عبدالعزيز آل سعود',
    party2Id: '1024436683',
    party2Name: 'خالد إبراهيم عبدالله الصبار',
    issueDate: '08-08-2023',
    expiryDate: '14-06-2028',
    issuerName: 'سعد مسعد ضيف الله الطبري',
  },
  'محمد عبدالرحمن الغامدي': {
    number: '38712204',
    type: 'تجاري',
    party1Id: '1052341890',
    party1Name: 'فهد سالم الشمري',
    party2Id: '1088234567',
    party2Name: 'محمد عبدالرحمن الغامدي',
    issueDate: '01-03-2024',
    expiryDate: '28-02-2027',
    issuerName: 'نورة عبدالله المطيري',
  },
};

const areaConversion: Record<string, number> = {
  'متر مربع': 1,
  'هكتار': 0.0001,
  'دونم': 0.001,
  'فدان': 0.000247105,
};

interface Step3Props {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

const Step3RequestData: React.FC<Step3Props> = ({ formData, setFormData }) => {
  const [ibanError, setIbanError] = useState('');
  const [ibanConfirmError, setIbanConfirmError] = useState('');

  const update = (field: keyof FormData, value: string | File | null) => {
    setFormData({ ...formData, [field]: value });
  };

  useEffect(() => {
    if (formData.licenseNumber && licenseData[formData.licenseNumber]) {
      const data = licenseData[formData.licenseNumber];
      const convertedArea = Math.round(data.totalArea * (areaConversion[data.unit] / areaConversion[formData.areaUnit]));

      setFormData({
        ...formData,
        farmLocation: data.location,
        longitude: data.longitude,
        latitude: data.latitude,
        licenseStartDate: data.startDate,
        licenseEndDate: data.endDate,
        totalArea: convertedArea.toLocaleString('ar-SA'),
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.licenseNumber, formData.areaUnit]);

  useEffect(() => {
    if (formData.agentName && agentData[formData.agentName]) {
      const data = agentData[formData.agentName];
      setFormData({
        ...formData,
        agentNumber: data.number,
        agentType: data.type,
        party1IdNumber: data.party1Id,
        party1Name: data.party1Name,
        party2IdNumber: data.party2Id,
        party2Name: data.party2Name,
        agentIssueDate: data.issueDate,
        agentExpiryDate: data.expiryDate,
        agentIssuerName: data.issuerName,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.agentName]);

  useEffect(() => {
    const organic = parseFloat(formData.organicArea.replace(/,/g, '')) || 0;
    const total = parseFloat(formData.totalArea.replace(/,/g, '')) || 0;
    const nonOrganic = Math.max(0, total - organic);
    setFormData({ ...formData, nonOrganicArea: nonOrganic.toLocaleString('ar-SA') });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.organicArea]);

  const handleIbanChange = (val: string) => {
    const clean = val.replace(/\s/g, '');
    const withPrefix = clean.startsWith('SA') ? clean : 'SA' + clean.replace(/^SA/i, '');
    update('iban', withPrefix.substring(0, 24));
    if (withPrefix.length < 24) {
      setIbanError('رقم الآيبان يجب أن يتكون من 24 خانة');
    } else {
      setIbanError('');
    }
  };

  const handleIbanConfirmChange = (val: string) => {
    const clean = val.replace(/\s/g, '');
    const withPrefix = clean.startsWith('SA') ? clean : 'SA' + clean.replace(/^SA/i, '');
    update('ibanConfirm', withPrefix.substring(0, 24));
    if (withPrefix !== formData.iban) {
      setIbanConfirmError('رقم الآيبان غير متطابق');
    } else {
      setIbanConfirmError('');
    }
  };

  const labelClass = "text-xs font-medium text-gray-500 mb-1 block";
  const inputClass = "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors";
  const readonlyClass = "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-gray-50 cursor-not-allowed";
  const selectClass = "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 cursor-pointer";

  return (
    <div className="fade-in space-y-5" dir="rtl">
      {/* Section 1: Farm License Data */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 px-5 py-3 flex items-center gap-2">
          <div className="w-1 h-5 bg-green-600 rounded-full"></div>
          <h3 className="text-gray-800 font-bold text-sm">بيانات ترخيص السجل الزراعي</h3>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* License Number */}
          <div className="lg:col-span-3">
            <label className={labelClass}>
              رقم ترخيص السجل الزراعي <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                value={formData.licenseNumber}
                onChange={(e) => update('licenseNumber', e.target.value)}
                className={selectClass}
              >
                <option value="">-- اختر رقم السجل الزراعي --</option>
                {Object.keys(licenseData).map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>موقع المزرعة</label>
            <input type="text" value={formData.farmLocation} readOnly className={readonlyClass} />
          </div>

          <div>
            <label className={labelClass}>خط الطول</label>
            <input type="text" value={formData.longitude} readOnly className={readonlyClass} />
          </div>

          <div>
            <label className={labelClass}>خط العرض</label>
            <input type="text" value={formData.latitude} readOnly className={readonlyClass} />
          </div>

          <div>
            <label className={labelClass}>تاريخ بداية الترخيص</label>
            <input type="text" value={formData.licenseStartDate} readOnly className={readonlyClass} />
          </div>

          <div>
            <label className={labelClass}>تاريخ نهاية الترخيص</label>
            <input type="text" value={formData.licenseEndDate} readOnly className={readonlyClass} />
          </div>
        </div>
      </div>

      {/* Section 2: Request Data */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 px-5 py-3 flex items-center gap-2">
          <div className="w-1 h-5 bg-green-600 rounded-full"></div>
          <h3 className="text-gray-800 font-bold text-sm">بيانات الطلب</h3>
          <span className="text-xs text-gray-400">بيانات الطلب من حيث شهادة التوثيق، وبيانات التسجيل.</span>
        </div>
        <div className="p-5 space-y-4">
          {/* Area Unit */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>
                وحدة المساحة <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.areaUnit}
                onChange={(e) => update('areaUnit', e.target.value)}
                className={selectClass}
              >
                <option value="متر مربع">متر مربع</option>
                <option value="هكتار">هكتار</option>
                <option value="دونم">دونم</option>
                <option value="فدان">فدان</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>مساحة المزرعة الكلية ({formData.areaUnit})</label>
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={formData.totalArea}
                  readOnly
                  className={readonlyClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                مساحة المزرعة العضوية ({formData.areaUnit}) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.organicArea}
                onChange={(e) => update('organicArea', e.target.value)}
                className={inputClass}
                placeholder="0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>مساحة الزراعة غير العضوية ({formData.areaUnit})</label>
              <input type="text" value={formData.nonOrganicArea} readOnly className={readonlyClass} />
            </div>

            {/* Certification */}
            <div className="md:col-span-2">
              <label className={labelClass}>
                حاصل على شهادة التوثيق <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-6 mt-1">
                {['نعم', 'لا'].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer">
                    <div
                      onClick={() => update('hasCertification', opt)}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                        formData.hasCertification === opt
                          ? 'border-green-600 bg-green-600'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {formData.hasCertification === opt && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="text-sm text-gray-700 font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>
                جهة التوثيق <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.certificationBody}
                onChange={(e) => update('certificationBody', e.target.value)}
                className={selectClass}
              >
                <option value="">-- اختر جهة التوثيق --</option>
                <option value="جهة 1 تجريبي">جهة 1 تجريبي</option>
                <option value="الهيئة السعودية للاعتماد">الهيئة السعودية للاعتماد</option>
                <option value="مركز التوثيق الزراعي">مركز التوثيق الزراعي</option>
                <option value="جهة توثيق معتمدة دولياً">جهة توثيق معتمدة دولياً</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>
                رقم تسجيل شعار المنتجات العضوية <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.organicLogoRegNumber}
                onChange={(e) => update('organicLogoRegNumber', e.target.value)}
                className={inputClass}
                placeholder="أدخل رقم التسجيل"
              />
            </div>

            <div>
              <label className={labelClass}>
                تاريخ البداية <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.certStartDate}
                onChange={(e) => update('certStartDate', e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                تاريخ النهاية <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.certEndDate}
                onChange={(e) => update('certEndDate', e.target.value)}
                className={inputClass}
                min={formData.certStartDate}
              />
            </div>
          </div>

          {/* IBAN Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
            <div>
              <label className={labelClass}>
                رقم الآيبان <span className="text-red-500">*</span>
              </label>
              <div className="flex">
                <div className="bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg px-3 py-2.5 text-sm font-bold text-gray-700 flex items-center">
                  SA
                </div>
                <input
                  type="text"
                  value={formData.iban.startsWith('SA') ? formData.iban.substring(2) : formData.iban}
                  onChange={(e) => handleIbanChange('SA' + e.target.value)}
                  className={`flex-1 border border-gray-300 rounded-l-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors ${ibanError ? 'border-red-400' : ''}`}
                  placeholder="أدخل 22 رقم بعد SA"
                  maxLength={22}
                />
                {formData.iban.length === 24 && !ibanError && (
                  <div className="mr-2 flex items-center">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              {ibanError && <p className="text-red-500 text-xs mt-1">{ibanError}</p>}
              <p className="text-gray-400 text-xs mt-1">يتكون من 24 خانة بما فيها SA</p>
            </div>

            <div>
              <label className={labelClass}>
                إعادة إدخال رقم الآيبان <span className="text-red-500">*</span>
              </label>
              <div className="flex">
                <div className="bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg px-3 py-2.5 text-sm font-bold text-gray-700 flex items-center">
                  SA
                </div>
                <input
                  type="text"
                  value={formData.ibanConfirm.startsWith('SA') ? formData.ibanConfirm.substring(2) : formData.ibanConfirm}
                  onChange={(e) => handleIbanConfirmChange('SA' + e.target.value)}
                  className={`flex-1 border border-gray-300 rounded-l-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors ${ibanConfirmError ? 'border-red-400' : ''}`}
                  placeholder="أعد إدخال رقم الآيبان"
                  maxLength={22}
                />
                {formData.ibanConfirm.length === 24 && !ibanConfirmError && (
                  <div className="mr-2 flex items-center">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              {ibanConfirmError && <p className="text-red-500 text-xs mt-1">{ibanConfirmError}</p>}
            </div>
          </div>

          {/* Agent Status */}
          <div className="pt-2 border-t border-gray-100 space-y-4">
            <div>
              <label className={labelClass}>
                حالة الوكيل <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-6 mt-1">
                {['يوجد وكيل', 'لا يوجد وكيل'].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer">
                    <div
                      onClick={() => update('agentStatus', opt)}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                        formData.agentStatus === opt
                          ? 'border-green-600 bg-green-600'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {formData.agentStatus === opt && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="text-sm text-gray-700 font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Agent Details - shown only if agent exists */}
            {formData.agentStatus === 'يوجد وكيل' && (
              <div className="space-y-4 p-4 bg-green-50 border border-green-100 rounded-xl fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      الوكيل <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.agentName}
                      onChange={(e) => update('agentName', e.target.value)}
                      className={selectClass}
                    >
                      <option value="">-- اختر الوكيل --</option>
                      {Object.keys(agentData).map((k) => (
                        <option key={k} value={k}>{k}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>رقم الوكالة</label>
                    <input type="text" value={formData.agentNumber} readOnly className={readonlyClass} />
                  </div>

                  <div>
                    <label className={labelClass}>نوع الوكالة</label>
                    <input type="text" value={formData.agentType} readOnly className={readonlyClass} />
                  </div>

                  <div>
                    <label className={labelClass}>رقم هوية الطرف الأول</label>
                    <input type="text" value={formData.party1IdNumber} readOnly className={readonlyClass} />
                  </div>

                  <div>
                    <label className={labelClass}>اسم الطرف الأول</label>
                    <input type="text" value={formData.party1Name} readOnly className={readonlyClass} />
                  </div>

                  <div>
                    <label className={labelClass}>رقم هوية الطرف الثاني</label>
                    <input type="text" value={formData.party2IdNumber} readOnly className={readonlyClass} />
                  </div>

                  <div>
                    <label className={labelClass}>اسم الطرف الثاني</label>
                    <input type="text" value={formData.party2Name} readOnly className={readonlyClass} />
                  </div>

                  <div>
                    <label className={labelClass}>تاريخ إصدار الوكالة</label>
                    <input type="text" value={formData.agentIssueDate} readOnly className={readonlyClass} />
                  </div>

                  <div>
                    <label className={labelClass}>تاريخ انتهاء الوكالة</label>
                    <input type="text" value={formData.agentExpiryDate} readOnly className={readonlyClass} />
                  </div>

                  <div>
                    <label className={labelClass}>اسم مُصدر الوكالة</label>
                    <input type="text" value={formData.agentIssuerName} readOnly className={readonlyClass} />
                  </div>
                </div>

                {/* Agent File Upload */}
                <div>
                  <label className={labelClass}>
                    ملف الوكالة <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-gray-400 mb-2">صيغة الملفات المسموحة (JPEG, PNG, JPG, PDF). حجم الملف لا يتجاوز 10 ميجابايت.</p>
                  {formData.agentFile ? (
                    <div className="flex items-center gap-3 p-3 bg-white border border-green-300 rounded-lg">
                      <svg className="w-8 h-8 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                      </svg>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-700 truncate">{formData.agentFile.name}</p>
                        <p className="text-xs text-gray-400">{(formData.agentFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="text-xs text-green-600 hover:text-green-800 font-medium px-2 py-1 border border-green-300 rounded">مشاهدة الملف</button>
                        <button className="text-xs text-blue-600 hover:text-blue-800 font-medium px-2 py-1 border border-blue-300 rounded">تنزيل الملف</button>
                        <button
                          onClick={() => update('agentFile', null)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-green-400 transition-colors bg-white group">
                      <svg className="w-6 h-6 text-gray-400 group-hover:text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <span className="text-sm text-gray-500 group-hover:text-green-600">اضغط لاختيار الملف</span>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            update('agentFile', e.target.files[0]);
                          }
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3RequestData;
