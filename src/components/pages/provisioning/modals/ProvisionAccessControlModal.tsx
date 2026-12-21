import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { Badge, BTN_GHOST_ICON, BTN_OUTLINE, BTN_PRIMARY, INPUT_CLS as BASE_INPUT_CLS, VIEW_FIELD_CLS, LABEL_CLS, REQUIRED_MARK, DateInput, BTN_CANCEL } from '../../collection/collectionUi';
// Ô nhập chuẩn + quy tắc ô bị khóa ở màn Xem chi tiết (giá trị đen, placeholder xám)
const INPUT_CLS = `${BASE_INPUT_CLS} ${VIEW_FIELD_CLS}`;

interface ProvisionAccessControlModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiName: string;
  onSave?: (data: any) => void;
  availableOrganizations?: string[];
  preConfiguredOrganizations?: string[];
  /** Chế độ sửa: đơn vị khóa, chỉ sửa thời hạn hiệu lực (log 288) */
  editPermission?: any | null;
  onUpdate?: (data: { validFrom: string; validTo: string }) => void;
}

export function ProvisionAccessControlModal({ 
  isOpen, 
  onClose, 
  apiName, 
  onSave, 
  availableOrganizations = [],
  preConfiguredOrganizations = [],
  editPermission = null,
  onUpdate
}: ProvisionAccessControlModalProps) {
  const [selectedOrgs, setSelectedOrgs] = useState<string[]>([]);
  const [orgSearchQuery, setOrgSearchQuery] = useState('');
  const [validFrom, setValidFrom] = useState('2026-05-19');
  const [validTo, setValidTo] = useState('2027-05-19');

  const generateToken = (org: string) => {
    const prefix = org.includes('Công an') ? 'BCA' : org.includes('Y tế') ? 'SYT' : 'ORG';
    const randomStr = Math.random().toString(36).substring(2, 10).toUpperCase();
    return `Bearer ${prefix}_${randomStr}_${Date.now().toString().slice(-6)}`;
  };

  useEffect(() => {
    if (isOpen) {
      setSelectedOrgs([...preConfiguredOrganizations]);
      setOrgSearchQuery('');
      setValidFrom(editPermission ? (editPermission.validFrom || '') : '');
      setValidTo(editPermission ? (editPermission.validTo || '') : '');
    }
  }, [isOpen, preConfiguredOrganizations, editPermission]);
  const isEdit = !!editPermission;

  if (!isOpen) return null;

  const getUsernameForOrg = (org: string) => {
    const saved = localStorage.getItem('provision_accounts');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const found = parsed.find((a: any) => a.organization === org && a.apiName === apiName);
          if (found) return found.username;
        }
      } catch (e) {
        console.error(e);
      }
    }
    // Fallback if not found: generate a default prefix based on organization name
    let prefix = 'org';
    if (org.includes('Công an')) prefix = 'ca';
    else if (org.includes('Y tế')) prefix = 'yte';
    else if (org.includes('Tài chính')) prefix = 'tc';
    else if (org.includes('Kế hoạch')) prefix = 'khdt';
    else if (org.includes('Lao động')) prefix = 'sld';
    else if (org.includes('Giáo dục')) prefix = 'sgd';
    else if (org.includes('Thông tin')) prefix = 'stttt';
    
    return `${prefix}_bacninh_default`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEdit) {
      if (!validFrom) { toast.error('Vui lòng nhập Hiệu lực từ ngày.'); return; }
      if (validTo && validTo < validFrom) { toast.error('Hiệu lực đến ngày phải sau Hiệu lực từ ngày.'); return; }
      onUpdate?.({ validFrom, validTo });
      onClose();
      return;
    }
    
    const newlySelected = selectedOrgs.filter(org => !preConfiguredOrganizations.includes(org));
    if (newlySelected.length === 0) {
      toast.error('Vui lòng chọn thêm ít nhất một Đơn vị/Tổ chức thụ hưởng mới.');
      return;
    }
    // Trường bắt buộc (trước đây do thuộc tính required của input date đảm nhận)
    if (!validFrom) {
      toast.error('Vui lòng nhập Hiệu lực từ ngày.');
      return;
    }
    if (validTo && validTo < validFrom) {
      toast.error('Hiệu lực đến ngày phải sau Hiệu lực từ ngày.');
      return;
    }

    const scopes: string[] = ['Đọc (GET)']; // Default scope since UI is removed

    if (onSave) {
      newlySelected.forEach(org => {
        onSave({
          id: Math.random().toString(36).substr(2, 9),
          organization: org,
          authorization: getUsernameForOrg(org),
          scopes: scopes.join(', '),
          ipWhitelist: 'Tất cả IP',
          validFrom,
          validTo,
          status: 'Hợp lệ'
        });
      });
    }
    onClose();
  };

  // Danh sách đơn vị (đơn vị đã khai báo ở API + đơn vị có tài khoản), lọc theo ô tìm kiếm
  const allOrgs = Array.from(new Set([...preConfiguredOrganizations, ...availableOrganizations]));
  const filteredOrgs = allOrgs.filter(org => org.toLowerCase().includes(orgSearchQuery.trim().toLowerCase()));

  // Bố cục theo site test (PM 16/12/2026): khung API được chọn → Đơn vị/Tổ chức thụ hưởng (Chọn tất cả | Bỏ chọn tất cả,
  // ô tìm kiếm, danh sách checkbox kèm nhãn Hợp lệ) → Hiệu lực từ ngày* / Hiệu lực đến ngày. Không có Username / IP Whitelist.
  return createPortal(
    <div style={{ zIndex: 999999 }} className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[600px] max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E2E8F0]">
          <h2 className="text-[16px] font-semibold text-[#020817]">
            {isEdit ? 'Cập nhật quyền truy cập API' : 'Cấp quyền truy cập API'}
          </h2>
          <button type="button" onClick={onClose} className={BTN_GHOST_ICON} title="Đóng" aria-label="Đóng">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 custom-scrollbar text-[13px] text-[#020817]">

            {/* API được chọn cấp quyền */}
            <div className="px-4 py-3 bg-[#EAF3FF] rounded-lg border border-[#BFDBFE] flex items-center gap-3">
              <span className="w-9 h-9 shrink-0 rounded-full bg-white border border-[#BFDBFE] inline-flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#155DFC]" />
              </span>
              <div className="min-w-0">
                <span className="text-[12px] text-[#155DFC] block">API được chọn cấp quyền</span>
                <span className="text-[14px] font-semibold text-[#020817] mt-0.5 block break-words">{apiName}</span>
              </div>
            </div>

            {isEdit ? (
              <div>
                <label className={LABEL_CLS}>Đơn vị / Tổ chức thụ hưởng <span className={REQUIRED_MARK}>*</span></label>
                <input type="text" disabled value={editPermission.organization} aria-label="Đơn vị / Tổ chức thụ hưởng" className={INPUT_CLS} />
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <label className="block text-[13px] font-medium text-[#020817]">
                    Đơn vị / Tổ chức thụ hưởng <span className={REQUIRED_MARK}>*</span>
                  </label>
                  {allOrgs.length > 0 && (
                    <div className="flex items-center gap-2 text-[13px]">
                      <button
                        type="button"
                        onClick={() => setSelectedOrgs(allOrgs)}
                        className="text-[#155DFC] hover:underline cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        Chọn tất cả
                      </button>
                      <span className="text-[#CBD5E1]">|</span>
                      <button
                        type="button"
                        onClick={() => setSelectedOrgs([...preConfiguredOrganizations])}
                        className="text-[#64748B] hover:text-[#020817] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        Bỏ chọn tất cả
                      </button>
                    </div>
                  )}
                </div>

                {allOrgs.length === 0 ? (
                  <p className="text-[#64748B] text-[13px]">Không có đơn vị nào khả dụng. Vui lòng kiểm tra tab Danh sách tài khoản.</p>
                ) : (
                  <>
                    <input
                      type="text"
                      placeholder="Tìm kiếm nhanh đơn vị..."
                      aria-label="Tìm kiếm nhanh đơn vị"
                      value={orgSearchQuery}
                      onChange={(e) => setOrgSearchQuery(e.target.value)}
                      className={INPUT_CLS}
                    />
                    <div className="border border-[#E2E8F0] rounded-lg p-1.5 space-y-1 bg-white max-h-[180px] overflow-y-auto custom-scrollbar">
                      {filteredOrgs.length === 0 ? (
                        <p className="text-[#64748B] text-center py-4 text-[13px]">Không tìm thấy đơn vị phù hợp</p>
                      ) : filteredOrgs.map(org => {
                        const isPreConfigured = preConfiguredOrganizations.includes(org);
                        const isChecked = selectedOrgs.includes(org) || isPreConfigured;
                        return (
                          <label
                            key={org}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border transition-colors ${
                              isPreConfigured
                                ? 'bg-[#F8FAFC] border-[#E2E8F0] cursor-not-allowed'
                                : isChecked
                                ? 'bg-[#F8FAFC] border-[#E2E8F0] cursor-pointer'
                                : 'bg-white border-transparent hover:bg-[#F8FAFC] cursor-pointer'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              disabled={isPreConfigured}
                              onChange={() => {
                                if (isPreConfigured) return;
                                setSelectedOrgs(isChecked ? selectedOrgs.filter(item => item !== org) : [...selectedOrgs, org]);
                              }}
                              className={`w-4 h-4 shrink-0 accent-blue-600 rounded ${isPreConfigured ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            />
                            <span className={`min-w-0 text-[13px] ${isChecked ? 'font-medium' : ''} ${isPreConfigured ? 'text-[#94A3B8]' : 'text-[#020817]'}`}>{org}</span>
                            <Badge label="Hợp lệ" variant="green" />
                          </label>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Thời hạn hiệu lực */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>
                  Hiệu lực từ ngày <span className={REQUIRED_MARK}>*</span>
                </label>
                <DateInput ariaLabel="Hiệu lực từ ngày" value={validFrom} onChange={setValidFrom} />
              </div>
              <div>
                <label className={LABEL_CLS}>Hiệu lực đến ngày</label>
                <DateInput ariaLabel="Hiệu lực đến ngày" value={validTo} onChange={setValidTo} />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#E2E8F0] flex justify-end gap-3">
            <button type="button" onClick={onClose} className={BTN_CANCEL}>
              Hủy bỏ
            </button>
            <button type="submit" className={BTN_PRIMARY}>
              {isEdit ? 'Cập nhật' : 'Cấp quyền truy cập'}
            </button>
          </div>
        </form>

      </div>
    </div>
  , document.body);
}
