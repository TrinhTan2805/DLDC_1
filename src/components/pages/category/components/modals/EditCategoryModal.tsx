import React, { ChangeEvent, useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { MasterDataEntity, DataType, ScopeType } from '../../categoryTypes';
import { Portal } from '../../../../common/Portal';

interface EditCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: Partial<MasterDataEntity>;
  onSave?: (updatedData: Partial<MasterDataEntity>) => void;
  isViewOnly?: boolean;
}

/**
 * Popup Xem/Sửa danh mục đơn giản, tinh tế.
 * Căn lề trái, nút bấm góc dưới phải theo mẫu người dùng đã duyệt.
 */
export function EditCategoryModal({
  isOpen,
  onClose,
  data,
  onSave,
  isViewOnly = false
}: EditCategoryModalProps) {
  const [formData, setFormData] = useState<Partial<MasterDataEntity>>(data);
  const [modalIndex, setModalIndex] = useState(1);

  useEffect(() => {
    setFormData(data);
  }, [data]);

  useEffect(() => {
    if (!isOpen) return;
    if (typeof window !== 'undefined') {
      window.__activeModalsCount = (window.__activeModalsCount || 0) + 1;
      setModalIndex(window.__activeModalsCount);
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.__activeModalsCount = Math.max(0, (window.__activeModalsCount || 0) - 1);
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (field: keyof MasterDataEntity, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const currentZIndex = 100 + modalIndex * 10;

  return (
    <Portal>
      <div 
        className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 animate-in fade-in duration-200" 
        style={{ 
          zIndex: currentZIndex
        }} 
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          onClose();
        }}
      >
        <div 
          className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          onClick={(e: any) => e.stopPropagation()}
        >
          <div className="p-8">
            {/* Header căn trái */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-[18px] font-bold text-slate-800 tracking-tight">
                  {isViewOnly ? 'Chi tiết danh mục' : 'Cập nhật thông tin danh mục'}
                </h3>
                <p className="text-slate-500 text-[13px] mt-1 font-medium">
                  {isViewOnly ? 'Xem thông tin chi tiết của bộ dữ liệu chủ' : 'Chỉnh sửa các thông số cơ bản của bộ dữ liệu chủ'}
                </p>
              </div>
              <button title="Nút bấm" onClick={onClose} className="p-2 rounded-xl transition-colors text-[#64748B] hover:bg-[#F1F5F9]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form 2 cột căn trái */}
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2 space-y-2">
                <label className="text-[13px] font-bold text-slate-700">Tên danh mục <span className="text-red-500">*</span></label>
                <input title="Dữ liệu"
                  type="text"
                  disabled={isViewOnly}
                  value={formData.name || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('name', e.target.value)}
                  className={`w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-[13px] font-medium outline-none ${isViewOnly ? 'cursor-not-allowed !bg-[#F0F0F0] !text-[#000000] !border-[rgba(0,0,0,0.26)]' : ''}`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">Loại dữ liệu</label>
                <select title="Dữ liệu"
                  disabled={isViewOnly}
                  value={formData.dataType || 'standard'}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) => handleInputChange('dataType', e.target.value as DataType)}
                  className={`w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-[13px] font-medium outline-none h-[44px] ${isViewOnly ? 'cursor-not-allowed !bg-[#F0F0F0] !text-[#000000] !border-[rgba(0,0,0,0.26)]' : ''}`}
                >
                  <option value="standard">Dữ liệu chuẩn</option>
                  <option value="reference">Dữ liệu tham chiếu</option>
                  <option value="transactional">Dữ liệu giao dịch</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">Cơ quan quản lý</label>
                <input title="Dữ liệu"
                  type="text"
                  disabled={isViewOnly}
                  value={formData.managingAgency || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('managingAgency', e.target.value)}
                  className={`w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-[13px] font-medium outline-none ${isViewOnly ? 'cursor-not-allowed !bg-[#F0F0F0] !text-[#000000] !border-[rgba(0,0,0,0.26)]' : ''}`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">Phạm vi</label>
                <select title="Dữ liệu"
                  disabled={isViewOnly}
                  value={formData.scope || 'national'}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) => handleInputChange('scope', e.target.value as ScopeType)}
                  className={`w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-[13px] font-medium outline-none h-[44px] ${isViewOnly ? 'cursor-not-allowed !bg-[#F0F0F0] !text-[#000000] !border-[rgba(0,0,0,0.26)]' : ''}`}
                >
                  <option value="national">Toàn quốc</option>
                  <option value="ministry">Cấp bộ</option>
                  <option value="provincial">Cấp tỉnh</option>
                  <option value="internal">Nội bộ</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">Mã danh mục</label>
                <input title="Dữ liệu"
                  type="text"
                  disabled
                  value={formData.code || ''}
                  className={`w-full px-4 py-2.5 border rounded-xl text-[13px] font-bold cursor-not-allowed ${isViewOnly ? 'bg-[#F0F0F0] border-[rgba(0,0,0,0.26)] text-[#000000]' : 'bg-slate-100 border-slate-200 text-slate-500'}`}
                />
              </div>

              <div className="col-span-2 space-y-2">
                <label className="text-[13px] font-bold text-slate-700">Mô tả</label>
                <textarea title="Dữ liệu"
                  disabled={isViewOnly}
                  rows={3}
                  value={formData.description || ''}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) => handleInputChange('description', e.target.value)}
                  className={`w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-[13px] font-medium outline-none resize-none ${isViewOnly ? 'cursor-not-allowed !bg-[#F0F0F0] !text-[#000000] !border-[rgba(0,0,0,0.26)]' : ''}`}
                />
              </div>
            </div>

            {/* Footer nút bấm góc dưới phải */}
            <div className="mt-10 flex justify-end gap-3">
              <button title="Nút bấm"
                onClick={onClose}
                className={`px-6 py-2.5 border rounded-xl transition-colors text-[13px] ${isViewOnly ? 'border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC]' : 'border-transparent bg-[#6C757D] text-white hover:bg-[#5A6268]'}`}
              >
                {isViewOnly ? 'Đóng' : 'Hủy'}
              </button>
              {!isViewOnly && onSave && (
                <button title="Nút bấm"
                  onClick={() => onSave(formData)}
                  className="px-8 py-2.5 rounded-xl transition-colors text-[13px] flex items-center gap-2 shadow-lg shadow-blue-100 bg-[#155DFC] text-white hover:bg-[#1447E6]"
                >
                  <Save className="w-4 h-4" />
                  Lưu thay đổi
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Portal>
  );
}
