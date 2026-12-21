import { AddGroupButton, FilterGroupRow, isFilterGroup, newFilterGroup } from '../common/AdvancedFilterGroup';
import React from 'react';
import { Filter, Plus, Trash2, CheckCircle, X, RefreshCw, Search } from 'lucide-react';
import {
  SEARCH_INPUT_CLS, SEARCH_BTN_CLS, filterBtnClass, INPUT_CLS, BTN_PRIMARY, BTN_OUTLINE, ROW_ICON_BTN, TOOLTIP_CLS, BTN_DESTRUCTIVE } from '../pages/collection/collectionUi';
import { Tooltip, TooltipTrigger, TooltipContent } from '../ui/tooltip';

interface CivilRegistryInfoSearchFilterProps {
  isFilterOpen: boolean;
  setIsFilterOpen: (isOpen: boolean) => void;
  filterConditions: any[];
  setFilterConditions: (conditions: any[]) => void;
  onRefresh?: () => void;
  /** Nút Tùy chọn cột (ColumnPicker) — đặt trước nút Bộ lọc */
  columnPicker?: React.ReactNode;
  isInline?: boolean;
  // Tìm kiếm (mục 5.19): chỉ chạy khi bấm nút Tìm kiếm hoặc Enter
  searchText?: string;
  setSearchText?: (text: string) => void;
  onSearch?: () => void;
  searchPlaceholder?: string;
}

// Nút icon 40×40 nền trắng có tooltip (mục 5.1 – Icon outline)
const ICON_OUTLINE_40 = 'w-10 h-10 shrink-0 rounded-lg border bg-white border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#020817] transition-colors flex items-center justify-center cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600';

// Trường dữ liệu cho điều kiện trong nhóm (Gom Nhóm) — giống danh sách trường ở điều kiện thường
const FILTER_FIELD_OPTIONS = [
  { value: 'name', label: 'Họ tên' },
  { value: 'number', label: 'Số đăng ký' },
  { value: 'date', label: 'Ngày đăng ký' },
  { value: 'address', label: 'Địa chỉ / Nơi đăng ký' },
];

export function CivilRegistryInfoSearchFilter({
  isFilterOpen,
  setIsFilterOpen,
  filterConditions,
  setFilterConditions,
  onRefresh,
  columnPicker,
  isInline = false,
  searchText = '',
  setSearchText,
  onSearch,
  searchPlaceholder = 'Tìm kiếm theo họ và tên, số đăng ký',
}: CivilRegistryInfoSearchFilterProps) {
  const updateCondition = (index: number, key: string, value: string) => {
    const newConditions = [...filterConditions];
    newConditions[index] = { ...newConditions[index], [key]: value };
    setFilterConditions(newConditions);
  };

  return (
    <div className={`flex-shrink-0 ${isInline ? 'mb-4' : 'px-6 py-4 border-b border-[#E2E8F0] bg-white'}`}>
      {/* Thanh công cụ: (ô tìm kiếm → nút Tìm kiếm) → nút Tùy chọn cột → nút Bộ lọc → nút Tải lại, cách nhau 6px */}
      <div className="flex items-center gap-1.5">
        {setSearchText && (
          <>
            <input
              aria-label="Tìm kiếm bản ghi"
              type="text"
              placeholder={searchPlaceholder}
              className={SEARCH_INPUT_CLS}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') onSearch?.(); }}
            />
            <button type="button" aria-label="Tìm kiếm" title="Tìm kiếm" onClick={onSearch} className={SEARCH_BTN_CLS}>
              <Search className="w-5 h-5" />
            </button>
          </>
        )}
        <div className={setSearchText ? 'contents' : 'ml-auto flex items-center gap-1.5'}>
          {columnPicker}
          <button
            type="button"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            aria-label="Bộ lọc nâng cao"
            aria-expanded={isFilterOpen}
            className={filterBtnClass(isFilterOpen)}
            title="Bộ lọc nâng cao"
          >
            {isFilterOpen ? <X className="w-5 h-5" /> : <Filter className="w-5 h-5" />}
          </button>

          {onRefresh && (
            <button type="button" onClick={onRefresh} aria-label="Tải lại" title="Tải lại" className={ICON_OUTLINE_40}>
              <RefreshCw className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Vùng lọc nâng cao: khung xám, cách thanh tìm kiếm 15px (mục 5.19) */}
      {isFilterOpen && (
        <div className="mt-[15px] p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[14px] font-medium text-[#020817]">Điều kiện lọc nâng cao</h4>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const newId = Date.now().toString();
                  setFilterConditions([...filterConditions, { id: newId, logic: 'AND', field: '', operator: '=', type: 'Text', value: '' }]);
                }}
                className={BTN_OUTLINE}
              >
                <Plus className="w-4 h-4" />
                Thêm điều kiện
              </button>
              <AddGroupButton className={BTN_OUTLINE} onClick={() => setFilterConditions([...filterConditions, newFilterGroup()])} />
            </div>
          </div>

          {filterConditions.length === 0 && (
            <p className="text-[13px] text-[#64748B]">Chưa có điều kiện lọc. Bấm "Thêm điều kiện" để bắt đầu.</p>
          )}

          <div className="space-y-2">
            {filterConditions.map((condition, index) => isFilterGroup(condition) ? (
              <FilterGroupRow key={condition.id} group={condition} showLogic={index > 0} fieldOptions={FILTER_FIELD_OPTIONS} variant="standard" onChange={(g) => setFilterConditions(filterConditions.map((c: any) => c.id === g.id ? g : c))} onRemove={() => setFilterConditions(filterConditions.filter((c: any) => c.id !== condition.id))} />
            ) : (
              <div key={condition.id} className="flex items-center gap-2">
                <div className="w-24 flex-shrink-0">
                  {index > 0 && (
                    <select aria-label="Toán tử logic" className={INPUT_CLS} value={condition.logic} onChange={(e) => updateCondition(index, 'logic', e.target.value)}>
                      <option value="AND">AND</option>
                      <option value="OR">OR</option>
                    </select>
                  )}
                </div>

                <select aria-label="Trường dữ liệu" className={`${INPUT_CLS} !w-auto flex-1`} value={condition.field} onChange={(e) => updateCondition(index, 'field', e.target.value)}>
                  <option value="" disabled hidden>-- Chọn trường dữ liệu --</option>
                  <option value="name">Họ tên</option>
                  <option value="number">Số đăng ký</option>
                  <option value="date">Ngày đăng ký</option>
                  <option value="address">Địa chỉ / Nơi đăng ký</option>
                </select>

                <select aria-label="Phép so sánh" className={`${INPUT_CLS} !w-auto flex-1`} value={condition.operator} onChange={(e) => updateCondition(index, 'operator', e.target.value)}>
                  <option value="=">Bằng (=)</option>
                  <option value="contains">Chứa</option>
                  <option value="starts">Bắt đầu</option>
                </select>

                <input
                  aria-label="Giá trị"
                  type="text"
                  className={`${INPUT_CLS} !w-auto flex-1`}
                  placeholder="Nhập giá trị..."
                  value={condition.value}
                  onChange={(e) => updateCondition(index, 'value', e.target.value)}
                />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label="Xóa điều kiện"
                      onClick={() => setFilterConditions(filterConditions.filter(c => c.id !== condition.id))}
                      className={`${ROW_ICON_BTN} hover:!text-[#DC2626] text-[#DC2626] hover:bg-[#FEF2F2]`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" sideOffset={4} className={TOOLTIP_CLS}>Xóa điều kiện</TooltipContent>
                </Tooltip>
              </div>
            ))}
          </div>

          {filterConditions.length > 0 && (
            <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center gap-3">
              <button type="button" className={BTN_PRIMARY}>
                <CheckCircle className="w-4 h-4" />
                Áp dụng bộ lọc
              </button>
              <button type="button" onClick={() => setFilterConditions([])} className={BTN_DESTRUCTIVE}>
                Xóa tất cả
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
