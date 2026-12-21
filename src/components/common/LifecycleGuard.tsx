import { useEffect, useState } from 'react';
import { Info, AlertTriangle, X } from 'lucide-react';
import { Portal } from './Portal';
import { ConfirmModal } from './ConfirmModal';
import { INPUT_CLS, LABEL_CLS, REQUIRED_MARK, BTN_OUTLINE, BTN_PRIMARY, BTN_DESTRUCTIVE, BTN_GHOST_ICON, BTN_CANCEL, confirmBtnClass } from '../pages/collection/collectionUi';

// Quy tắc xóa / ngừng / thu hồi dùng chung (log 285):
// - Xóa: chỉ khi bản ghi CHƯA được sử dụng; đang được dùng → popup "Không thể xóa" liệt kê nơi đang dùng.
// - Ngừng hoạt động / Thu hồi công bố: làm ngay, không cần duyệt, BẮT BUỘC nhập lý do (≤ 500 ký tự).
// - Lý do hiển thị ở: tooltip nhãn trạng thái (danh sách), khung thông báo đầu màn chi tiết, Lịch sử thao tác.

/** Một nơi đang sử dụng bản ghi, VD: { label: 'Metadata', items: ['metadata_ls.xlsx'] } */
export interface UsageRef {
  label: string;
  items: string[];
  count?: number; // số hiển thị trong ngoặc khi khác số dòng items (VD: tổng lượt gọi)
}

/** 1 dòng Lịch sử thao tác (ngừng / kích hoạt lại / thu hồi / công bố lại…) */
export interface LifecycleLog {
  at: string; // dd/mm/yyyy hh:mm
  action: string;
  by: string;
  reason?: string;
}

export const REASON_MAX = 500;
export const CURRENT_USER = 'Quản trị hệ thống';

export const nowVN = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

/** Các nơi đang dùng (bỏ nhóm rỗng) */
export const activeUsages = (usages: UsageRef[]) => usages.filter(u => u.items.length > 0);

/** Lý do khóa nút Xóa theo việc sử dụng — dùng cho tooltip MenuAction / RowIconAction */
export const usageBlockReason = (usages: UsageRef[]) => {
  const used = activeUsages(usages);
  return used.length ? `Đang được sử dụng tại: ${used.map(u => `${u.label} (${(u.count ?? u.items.length).toLocaleString('vi-VN')})`).join(', ')}` : null;
};

/** Popup "Không thể xóa": nêu rõ bản ghi đang được dùng ở đâu (tối đa 5 tên mỗi nhóm) */
export function DeleteBlockedModal({ isOpen, onClose, entityLabel, name, usages, hint }: {
  isOpen: boolean;
  onClose: () => void;
  entityLabel: string; // VD: 'danh mục', 'dịch vụ'
  name: string;
  usages: UsageRef[];
  hint?: string; // hướng dẫn gỡ, VD: 'Vui lòng ngừng hoạt động dịch vụ trước khi xóa.'
}) {
  const used = activeUsages(usages);
  return (
    <ConfirmModal
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={onClose}
      type="warning"
      hideConfirm
      cancelText="Đóng"
      title={`Không thể xóa ${entityLabel}`}
      subtitle={`${entityLabel.charAt(0).toUpperCase()}${entityLabel.slice(1)} đang được sử dụng`}
      message={
        <div className="space-y-3">
          <p>
            Không thể xóa {entityLabel} <strong className="font-medium">{name}</strong> vì đang được sử dụng tại:
          </p>
          <ul className="space-y-2">
            {used.map(u => (
              <li key={u.label} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
                <div className="font-medium">{u.label} ({(u.count ?? u.items.length).toLocaleString('vi-VN')})</div>
                <ul className="mt-1 list-disc pl-5 text-[#475569]">
                  {u.items.slice(0, 5).map(it => <li key={it}>{it}</li>)}
                  {u.items.length > 5 && <li className="list-none -ml-5 text-[#64748B]">… và {u.items.length - 5} mục khác</li>}
                </ul>
              </li>
            ))}
          </ul>
          {hint && <p className="text-[#64748B]">{hint}</p>}
        </div>
      }
    />
  );
}

/** Popup xác nhận có ô nhập lý do bắt buộc (Ngừng hoạt động, Thu hồi công bố, Kích hoạt lại…) — bố cục như ConfirmModal */
export function ReasonConfirmModal({ isOpen, onClose, onConfirm, title, subtitle, message, confirmText, type = 'warning', reasonLabel = 'Lý do' }: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  title: string;
  subtitle?: string;
  message: React.ReactNode;
  confirmText: string;
  type?: 'warning' | 'info';
  reasonLabel?: string;
}) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { if (isOpen) { setReason(''); setError(''); } }, [isOpen]);
  if (!isOpen) return null;

  const Icon = type === 'warning' ? AlertTriangle : Info;
  const submit = () => {
    const r = reason.trim();
    if (!r) { setError(`Vui lòng nhập ${reasonLabel.toLowerCase()}`); return; }
    onConfirm(r);
    onClose();
  };

  return (
    <Portal>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[9200]" onClick={onClose}>
        <div role="alertdialog" aria-modal="true" aria-labelledby="reason-modal-title"
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
          <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-start gap-3">
            <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${type === 'warning' ? 'bg-[#FFF7ED] text-[#D97706]' : 'bg-[#EAF3FF] text-[#155DFC]'}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 pt-0.5">
              <h3 id="reason-modal-title" className="text-[16px] font-semibold text-[#020817] leading-6">{title}</h3>
              {subtitle && <p className="text-[13px] text-[#64748B] mt-0.5 leading-5">{subtitle}</p>}
            </div>
            <button type="button" onClick={onClose} className={BTN_GHOST_ICON} aria-label="Đóng" title="Đóng"><X className="w-5 h-5" /></button>
          </div>
          <div className="px-6 py-4 text-[13px] text-[#020817] leading-5 space-y-3">
            <div>{message}</div>
            <div>
              <label htmlFor="lifecycle-reason" className={LABEL_CLS}>{reasonLabel} <span className={REQUIRED_MARK}>*</span></label>
              <textarea id="lifecycle-reason" rows={3} maxLength={REASON_MAX} value={reason} autoFocus
                onChange={e => { setReason(e.target.value); if (error) setError(''); }}
                placeholder={`Nhập ${reasonLabel.toLowerCase()}`}
                className={`${INPUT_CLS} !h-auto py-2 resize-none ${error ? '!border-[#DC2626]' : ''}`} />
              <div className="mt-1 flex justify-between text-[12px]">
                <span className="text-[#DC2626]">{error}</span>
                <span className="text-[#64748B]">{reason.length}/{REASON_MAX}</span>
              </div>
            </div>
          </div>
          <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex justify-end gap-3">
            <button type="button" onClick={onClose} className={BTN_CANCEL}>Hủy</button>
            <button type="button" onClick={submit} className={confirmBtnClass(confirmText)}>{confirmText}</button>
          </div>
        </div>
      </div>
    </Portal>
  );
}

/** Khung thông báo ở đầu màn chi tiết khi bản ghi đã ngừng / đã thu hồi */
export function LifecycleNotice({ title, log }: { title: string; log?: LifecycleLog }) {
  if (!log) return null;
  return (
    <div role="status" className="flex gap-3 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-[13px] text-[#020817]">
      <Info className="w-5 h-5 shrink-0 text-[#D97706]" />
      <div className="space-y-0.5 min-w-0">
        <div className="font-semibold">{title}</div>
        {log.reason && <div><span className="text-[#64748B]">Lý do:</span> {log.reason}</div>}
        <div className="text-[#64748B]">Người thực hiện: <span className="text-[#020817]">{log.by}</span> · Thời gian: <span className="text-[#020817]">{log.at}</span></div>
      </div>
    </div>
  );
}

/** Bảng Lịch sử thao tác (mới nhất trên cùng) */
export function LifecycleHistory({ logs }: { logs?: LifecycleLog[] }) {
  const rows = [...(logs || [])].reverse();
  const th = 'px-3 py-[13px] leading-4 font-bold text-black whitespace-nowrap text-[13px] text-left';
  const td = 'px-3 py-2 text-[13px] text-black align-top';
  return (
    <div>
      <div className="text-[14px] font-semibold text-[#020817] mb-2">Lịch sử thao tác</div>
      <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
        <table className="w-full">
          <thead className="bg-[#F8FAFC]">
            <tr className="border-b border-[#E2E8F0]">
              <th className={`${th} w-[150px]`}>Thời gian</th>
              <th className={`${th} w-[150px]`}>Thao tác</th>
              <th className={`${th} w-[170px]`}>Người thực hiện</th>
              <th className={th}>Lý do</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={4} className="py-6 text-center text-[13px] text-[#64748B]">Chưa có thao tác</td></tr>
            ) : rows.map((l, i) => (
              <tr key={i} className="border-b border-[#E2E8F0] last:border-0">
                <td className={`${td} whitespace-nowrap`}>{l.at}</td>
                <td className={`${td} whitespace-nowrap`}>{l.action}</td>
                <td className={`${td} whitespace-nowrap`}>{l.by}</td>
                <td className={`${td} break-words`}>{l.reason || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
