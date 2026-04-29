import React, { useState } from 'react';

interface AttachmentFile {
  id: string;
  name: string;
  description: string;
  required: boolean;
  accepts: string;
  file: File | null;
}

const Step4Attachments: React.FC = () => {
  const [attachments, setAttachments] = useState<AttachmentFile[]>([
    {
      id: 'organic_cert',
      name: 'شهادة التوثيق العضوي',
      description: 'الشهادة الرسمية الدالة على اعتماد المزرعة في برنامج الزراعة العضوية',
      required: true,
      accepts: '.pdf,.jpg,.jpeg,.png',
      file: null,
    },
    {
      id: 'farm_record',
      name: 'صورة السجل الزراعي',
      description: 'نسخة واضحة من السجل الزراعي المعتمد والساري',
      required: true,
      accepts: '.pdf,.jpg,.jpeg,.png',
      file: null,
    },
    {
      id: 'area_report',
      name: 'تقرير المساحة المزروعة',
      description: 'تقرير يوضح المساحة الكلية وتوزيعها بين العضوية وغير العضوية',
      required: false,
      accepts: '.pdf',
      file: null,
    },
    {
      id: 'support_docs',
      name: 'مستندات داعمة إضافية',
      description: 'أي مستندات إضافية تدعم الطلب (اختياري)',
      required: false,
      accepts: '.pdf,.jpg,.jpeg,.png',
      file: null,
    },
  ]);

  const [notes, setNotes] = useState('');

  const handleFileChange = (id: string, file: File | null) => {
    setAttachments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, file } : a))
    );
  };

  const removeFile = (id: string) => {
    handleFileChange(id, null);
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (ext === 'pdf') {
      return (
        <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
        </svg>
      );
    }
    return (
      <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
      </svg>
    );
  };

  const requiredCount = attachments.filter((a) => a.required).length;
  const uploadedRequired = attachments.filter((a) => a.required && a.file).length;

  return (
    <div className="fade-in space-y-5" dir="rtl">
      {/* Progress Summary */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-800 text-sm flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
            مرفقات الطلب
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">الإلزامية:</span>
            <span className={`text-sm font-bold ${uploadedRequired === requiredCount ? 'text-green-600' : 'text-orange-500'}`}>
              {uploadedRequired} / {requiredCount}
            </span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${requiredCount > 0 ? (uploadedRequired / requiredCount) * 100 : 0}%` }}
          />
        </div>
        {uploadedRequired < requiredCount && (
          <p className="text-orange-600 text-xs mt-2">يرجى رفع جميع المرفقات الإلزامية للمتابعة</p>
        )}
        {uploadedRequired === requiredCount && requiredCount > 0 && (
          <p className="text-green-600 text-xs mt-2 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            تم رفع جميع المرفقات الإلزامية
          </p>
        )}
      </div>

      {/* Attachments List */}
      <div className="space-y-4">
        {attachments.map((att, index) => (
          <div
            key={att.id}
            className={`bg-white border rounded-xl shadow-sm overflow-hidden transition-all duration-200 ${
              att.file ? 'border-green-200' : att.required ? 'border-gray-200' : 'border-gray-100'
            }`}
          >
            <div className="px-5 py-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    att.file ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {att.file ? (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-gray-800 text-sm">{att.name}</h4>
                      {att.required ? (
                        <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-medium">إلزامي</span>
                      ) : (
                        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">اختياري</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{att.description}</p>
                  </div>
                </div>
              </div>

              {/* File Upload or Uploaded File */}
              {att.file ? (
                <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  {getFileIcon(att.file.name)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{att.file.name}</p>
                    <p className="text-xs text-gray-400">{(att.file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button className="text-xs text-green-600 hover:text-green-800 font-medium px-3 py-1.5 border border-green-300 rounded-lg hover:bg-green-50 transition-colors">
                      مشاهدة
                    </button>
                    <button
                      onClick={() => removeFile(att.id)}
                      className="text-xs text-red-500 hover:text-red-700 font-medium px-3 py-1.5 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ) : (
                <label className={`flex flex-col items-center justify-center gap-2 p-5 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-200 group ${
                  att.required ? 'border-gray-300 hover:border-green-400 hover:bg-green-50' : 'border-gray-200 hover:border-gray-400 hover:bg-gray-50'
                }`}>
                  <svg className={`w-7 h-7 transition-colors ${att.required ? 'text-gray-400 group-hover:text-green-500' : 'text-gray-300 group-hover:text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <div className="text-center">
                    <span className={`text-sm font-medium transition-colors ${att.required ? 'text-gray-600 group-hover:text-green-700' : 'text-gray-400 group-hover:text-gray-600'}`}>
                      اضغط لاختيار الملف
                    </span>
                    <p className="text-xs text-gray-400 mt-1">
                      الصيغ المسموحة: {att.accepts.replace(/\./g, '').replace(/,/g, ', ').toUpperCase()} | الحجم الأقصى: 10 MB
                    </p>
                  </div>
                  <input
                    type="file"
                    accept={att.accepts}
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleFileChange(att.id, e.target.files[0]);
                      }
                    }}
                  />
                </label>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Notes Section */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 text-sm mb-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          ملاحظات إضافية (اختياري)
        </h3>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none transition-colors"
          rows={4}
          placeholder="أضف أي ملاحظات أو معلومات إضافية تتعلق بطلبك..."
        />
        <p className="text-xs text-gray-400 mt-1 text-left">{notes.length} / 500</p>
      </div>
    </div>
  );
};

export default Step4Attachments;
