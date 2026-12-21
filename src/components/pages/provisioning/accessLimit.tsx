// Giới hạn khai thác của dịch vụ API (PM 21/12/2026 — log 289)
// - Tần suất cung cấp giữ nguyên ô riêng (giây) ở tab Cấu hình API & Giao thức.
// - Lịch khai thác làm theo phần lập lịch ở Thiết lập thu thập (DataCollectionConfigSection):
//   Lặp lại Hằng ngày / Hằng tuần / Hằng tháng + Lặp lại trong N (ngày / tuần vào … / tháng vào …),
//   Hằng tuần chọn thứ, Hằng tháng chọn "ngày D" (PM bỏ lựa chọn "[Đầu tiên…Cuối cùng] [thứ]").
// - Thời gian: Cả ngày hoặc theo khung giờ (nhiều khung, hỗ trợ qua nửa đêm), ô giờ gõ HH:mm 24 giờ.
//   Ví dụ "1 tháng khai thác 1 lần" = Hằng tháng, mỗi 1 tháng vào ngày 1, khung 01:00–07:00.
// - Áp dụng chung cho API (mọi đơn vị được phân quyền). Gọi ngoài lịch / khung giờ bị từ chối và ghi log.
import React from 'react';
import { Clock, Plus, Trash2 } from 'lucide-react';
import { INPUT_CLS } from '../collection/collectionUi';

export interface AccessWindow { from: string; to: string }
export type AccessCycle = 'daily' | 'weekly' | 'monthly';
export interface AccessLimit {
  cycle: AccessCycle;
  /** Lặp lại mỗi N ngày / tuần / tháng */
  interval: string;
  /** Hằng tuần: 1 = Thứ hai … 7 = Chủ Nhật */
  weekDays: number[];
  /** Hằng tháng: ngày khai thác trong tháng (1…31) */
  monthDate: string;
  mode: 'all' | 'window';
  windows: AccessWindow[];
}

export const WEEK_DAYS: { value: number; label: string }[] = [
  { value: 1, label: 'Thứ hai' }, { value: 2, label: 'Thứ ba' }, { value: 3, label: 'Thứ tư' }, { value: 4, label: 'Thứ năm' },
  { value: 5, label: 'Thứ sáu' }, { value: 6, label: 'Thứ 7' }, { value: 7, label: 'Chủ Nhật' },
];
const CYCLE_LABEL: Record<AccessCycle, string> = { daily: 'Hằng ngày', weekly: 'Hằng tuần', monthly: 'Hằng tháng' };
const INTERVAL_LABEL: Record<AccessCycle, string> = { daily: 'ngày', weekly: 'tuần vào', monthly: 'tháng vào' };

export const DEFAULT_ACCESS_LIMIT: AccessLimit = {
  cycle: 'daily', interval: '1', weekDays: [], monthDate: '1',
  mode: 'all', windows: [{ from: '01:00', to: '07:00' }],
};

/** Đọc cấu hình đã lưu của dịch vụ (chưa cấu hình → Hằng ngày · Cả ngày) */
export const loadAccessLimit = (service: any): AccessLimit => {
  const saved = service?.accessLimit;
  if (!saved) return { ...DEFAULT_ACCESS_LIMIT };
  return {
    ...DEFAULT_ACCESS_LIMIT,
    ...saved,
    windows: saved.windows?.length ? saved.windows : DEFAULT_ACCESS_LIMIT.windows,
    weekDays: Array.isArray(saved.weekDays) ? saved.weekDays : [],
  };
};

/** Có giới hạn thực sự (khác "Hằng ngày, mỗi 1 ngày · Cả ngày") */
export const hasAccessLimit = (l?: AccessLimit | null) => !!l && (l.mode === 'window' || l.cycle !== 'daily' || Number(l.interval) > 1);

const isOvernight = (w: AccessWindow) => w.to <= w.from;
const isValidTime = (t: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
export const describeWindows = (l: AccessLimit) =>
  l.mode === 'all' ? 'Cả ngày' : l.windows.map(w => `${w.from}–${w.to}${isOvernight(w) ? ' (hôm sau)' : ''}`).join(', ');
export const describeCycle = (l: AccessLimit) => {
  const n = parseInt(l.interval) || 1;
  if (l.cycle === 'daily') return n === 1 ? 'Hằng ngày' : `Mỗi ${n} ngày`;
  if (l.cycle === 'weekly') {
    const days = WEEK_DAYS.filter(d => l.weekDays.includes(d.value)).map(d => d.label).join(', ');
    return `Mỗi ${n} tuần${days ? ` vào ${days}` : ''}`;
  }
  return `Mỗi ${n} tháng vào ngày ${l.monthDate}`;
};
/** Câu tóm lược đầy đủ (lịch + thời gian) */
export const describeAccessLimit = (l: AccessLimit) =>
  `${describeCycle(l)}, ${l.mode === 'all' ? 'cả ngày' : `trong khung giờ ${describeWindows(l)}`}`;

/** Lỗi ô "Lặp lại trong" (số nguyên ≥ 1) */
export const intervalErrorOf = (l: AccessLimit): string | null => {
  if (l.interval === '') return 'Vui lòng nhập số lần lặp lại (số nguyên lớn hơn 0).';
  const n = Number(l.interval);
  return !Number.isInteger(n) || n < 1 ? 'Lặp lại trong phải là số nguyên lớn hơn 0.' : null;
};
/** Lỗi ô "ngày" của Hằng tháng (số nguyên 1–31) */
export const monthDateErrorOf = (l: AccessLimit): string | null => {
  if (l.cycle !== 'monthly') return null;
  if (l.monthDate === '') return 'Vui lòng nhập ngày khai thác trong tháng (1–31).';
  const d = Number(l.monthDate);
  return !Number.isInteger(d) || d < 1 || d > 31 ? 'Ngày khai thác trong tháng phải từ 1 đến 31.' : null;
};

/** Kiểm tra trước khi lưu — trả về thông báo lỗi hoặc null */
export const validateAccessLimit = (l: AccessLimit): string | null => {
  const basic = intervalErrorOf(l) || monthDateErrorOf(l);
  if (basic) return basic;
  if (l.cycle === 'weekly' && l.weekDays.length === 0) return 'Vui lòng chọn ít nhất 1 thứ trong tuần được khai thác.';
  if (l.mode === 'window') {
    if (l.windows.length === 0) return 'Vui lòng thêm ít nhất 1 khung giờ khai thác.';
    if (l.windows.some(w => !isValidTime(w.from) || !isValidTime(w.to))) return 'Vui lòng nhập đủ giờ bắt đầu và giờ kết thúc hợp lệ (HH:mm) cho từng khung giờ.';
    if (l.windows.some(w => w.from === w.to)) return 'Giờ bắt đầu và giờ kết thúc của khung giờ không được trùng nhau.';
  }
  return null;
};

// ===== UI — bố cục theo phần lập lịch ở Thiết lập thu thập =====
const ROW_LABEL = 'w-32 text-[13px] font-semibold text-[#020817] shrink-0';
const SELECT_CLS = `${INPUT_CLS} cursor-pointer`;
const ERR_BORDER = '!border-[#DC2626] focus:!ring-[#DC2626]';
/** Chỉ giữ chữ số, tối đa `max` ký tự (chặn gõ chữ, dấu âm, số thập phân, e) */
const digitsOnly = (raw: string, max: number) => raw.replace(/\D/g, '').slice(0, max);

function Divider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[13px] font-bold text-[#020817]">{title}</span>
      <div className="flex-1 border-t border-[#E2E8F0] mt-1" />
    </div>
  );
}

/** Ô giờ gõ trực tiếp HH:mm (24 giờ), tự chèn ":" — giống ô "Thực hiện lúc" ở Thiết lập thu thập */
function TimeInput({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const invalid = value.length === 5 && !isValidTime(value);
  const handle = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    onChange(digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits);
  };
  return (
    <div className={`flex items-center w-[130px] h-10 border rounded-lg overflow-hidden bg-white focus-within:ring-2 focus-within:ring-blue-600 ${invalid ? 'border-[#DC2626]' : 'border-[#E2E8F0]'}`}>
      <input
        type="text"
        inputMode="numeric"
        aria-label={label}
        aria-invalid={invalid || undefined}
        placeholder="HH:mm"
        maxLength={5}
        value={value}
        onChange={(e) => handle(e.target.value)}
        className="flex-1 min-w-0 h-full px-3 text-[13px] text-[#020817] bg-transparent focus:outline-none tabular-nums"
      />
      <div className="h-full px-2.5 flex items-center bg-[#F8FAFC] border-l border-[#E2E8F0] text-[#475569] shrink-0" aria-hidden="true">
        <Clock className="w-4 h-4" />
      </div>
    </div>
  );
}

/** Khối "Giới hạn khai thác": Lịch khai thác + Thời gian cho phép + Tóm lược */
export function AccessLimitSection({ value, onChange }: { value: AccessLimit; onChange: (v: AccessLimit) => void }) {
  const set = (patch: Partial<AccessLimit>) => onChange({ ...value, ...patch });
  const setWindow = (i: number, patch: Partial<AccessWindow>) => set({ windows: value.windows.map((w, idx) => (idx === i ? { ...w, ...patch } : w)) });
  const intervalError = intervalErrorOf(value);
  const monthDateError = monthDateErrorOf(value);
  const toggleDay = (d: number) => set({ weekDays: value.weekDays.includes(d) ? value.weekDays.filter(x => x !== d) : [...value.weekDays, d].sort() });

  return (
    <div className="space-y-5">
      <Divider title="Lịch khai thác" />

      {/* Lặp lại */}
      <div className="flex items-center gap-6">
        <label htmlFor="access-cycle" className={ROW_LABEL}>Lặp lại</label>
        <div className="flex-1 max-w-[420px]">
          <select
            id="access-cycle"
            value={value.cycle}
            onChange={(e) => set({ cycle: e.target.value as AccessCycle, interval: '1', weekDays: [] })}
            className={SELECT_CLS}
          >
            {(Object.keys(CYCLE_LABEL) as AccessCycle[]).map(c => <option key={c} value={c}>{CYCLE_LABEL[c]}</option>)}
          </select>
        </div>
      </div>

      {/* Lặp lại trong */}
      <div className="flex items-start gap-6">
        <label htmlFor="access-interval" className={`${ROW_LABEL} pt-2.5`}>Lặp lại trong</label>
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="w-24 shrink-0">
              <input
                id="access-interval"
                type="text"
                inputMode="numeric"
                maxLength={3}
                aria-invalid={intervalError ? true : undefined}
                value={value.interval}
                onChange={(e) => set({ interval: digitsOnly(e.target.value, 3) })}
                className={`${INPUT_CLS} ${intervalError ? ERR_BORDER : ''}`}
              />
            </span>
            <span className="text-[13px] text-[#020817]">{INTERVAL_LABEL[value.cycle]}</span>
            {/* Hằng tháng: "ngày [D]" nằm cùng hàng với "N tháng vào"; chỉ nhận số 1–31 */}
            {value.cycle === 'monthly' && (
              <>
                <span className="text-[13px] text-[#020817] whitespace-nowrap">ngày</span>
                <span className="w-24 shrink-0">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={2}
                    placeholder="1–31"
                    aria-label="Ngày trong tháng"
                    aria-invalid={monthDateError ? true : undefined}
                    value={value.monthDate}
                    onChange={(e) => set({ monthDate: digitsOnly(e.target.value, 2) })}
                    className={`${INPUT_CLS} ${monthDateError ? ERR_BORDER : ''}`}
                  />
                </span>
              </>
            )}
          </div>
          {(intervalError || monthDateError) ? (
            <p role="alert" className="-mt-1 text-[12px] text-[#DC2626]">{intervalError || monthDateError}</p>
          ) : value.cycle === 'monthly' && Number(value.monthDate) > 28 && (
            <p className="-mt-1 text-[12px] text-[#64748B]">Tháng không có ngày {value.monthDate} thì khai thác vào ngày cuối tháng.</p>
          )}

          {value.cycle === 'weekly' && (
            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-1">
              {WEEK_DAYS.map(d => (
                <label key={d.value} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={value.weekDays.includes(d.value)} onChange={() => toggleDay(d.value)} className="w-4 h-4 accent-blue-600 cursor-pointer" />
                  <span className="text-[13px] text-[#020817]">{d.label}</span>
                </label>
              ))}
            </div>
          )}

        </div>
      </div>

      <Divider title="Thời gian" />

      {/* Khung giờ cho phép khai thác */}
      <div className="flex items-start gap-6">
        <span className={`${ROW_LABEL} pt-2.5`}>Khung giờ</span>
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex items-center gap-6 h-10" role="radiogroup" aria-label="Khung giờ cho phép khai thác">
            {([['all', 'Cả ngày'], ['window', 'Theo khung giờ']] as const).map(([k, text]) => (
              <label key={k} className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] text-[#020817] cursor-pointer">
                <input type="radio" name="access-mode" checked={value.mode === k} onChange={() => set({ mode: k })} className="w-4 h-4 accent-blue-600 cursor-pointer" />
                {text}
              </label>
            ))}
          </div>

          {value.mode === 'window' && (
            <div className="space-y-3">
              {value.windows.map((w, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-[56px] text-[13px] text-[#64748B]">Khung {i + 1}</span>
                  <TimeInput label={`Khung ${i + 1} từ giờ`} value={w.from} onChange={(v) => setWindow(i, { from: v })} />
                  <span className="text-[13px] text-[#64748B]">đến</span>
                  <TimeInput label={`Khung ${i + 1} đến giờ`} value={w.to} onChange={(v) => setWindow(i, { to: v })} />
                  {isValidTime(w.from) && isValidTime(w.to) && w.to < w.from && <span className="text-[12px] text-[#64748B] whitespace-nowrap">(sang hôm sau)</span>}
                  {value.windows.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Xóa khung ${i + 1}`}
                      title="Xóa khung giờ"
                      onClick={() => set({ windows: value.windows.filter((_, idx) => idx !== i) })}
                      className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => set({ windows: [...value.windows, { from: '', to: '' }] })}
                className="inline-flex items-center gap-1.5 text-[13px] text-[#155DFC] hover:underline cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                <Plus className="w-4 h-4" /> Thêm khung giờ
              </button>
            </div>
          )}
          <p className="text-[12px] text-[#64748B]">Theo giờ máy chủ (GMT+7), định dạng 24 giờ. Gọi ngoài lịch hoặc ngoài khung giờ sẽ bị từ chối và ghi log.</p>
        </div>
      </div>

      <Divider title="Tóm lược" />
      <div className="flex items-start gap-6">
        <span className={ROW_LABEL}>Mô tả</span>
        <p className="flex-1 text-[13px] text-[#020817]" aria-live="polite">{describeAccessLimit(value)}</p>
      </div>
    </div>
  );
}
