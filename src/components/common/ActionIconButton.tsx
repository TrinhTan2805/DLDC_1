import React from 'react';
import { 
  Eye, 
  SquarePen, 
  Trash2, 
  Settings, 
  Check, 
  Ban, 
  Send,
  Plus,
  LucideIcon,
  PowerOff
} from 'lucide-react';
import { rowIconCls, type IconTone } from '../pages/collection/collectionUi';

export type ActionType = 'view' | 'edit' | 'delete' | 'setup' | 'approve' | 'reject' | 'submit' | 'add' | 'expire';

interface ActionIconButtonProps {
  action: ActionType;
  onClick?: (e: any) => void;
  title?: string;
  className?: string;
  iconSize?: number;
  disabled?: boolean;
}

// Màu theo nhóm hành động — artifact Chuẩn màu nút bấm (icon cột Thao tác, chốt 15/12/2026)
const actionConfig: Record<ActionType, { icon: LucideIcon; tone: IconTone; defaultTitle: string; iconClass?: string }> = {
  view: { icon: Eye, tone: 'view', defaultTitle: 'Xem chi tiết' },
  add: { icon: Plus, tone: 'other', defaultTitle: 'Thêm mới' },
  edit: { icon: SquarePen, tone: 'edit', defaultTitle: 'Chỉnh sửa' },
  delete: { icon: Trash2, tone: 'danger', defaultTitle: 'Xóa' },
  setup: { icon: Settings, tone: 'other', defaultTitle: 'Thiết lập' },
  approve: { icon: Check, tone: 'approve', defaultTitle: 'Phê duyệt' },
  reject: { icon: Ban, tone: 'danger', defaultTitle: 'Từ chối' },
  submit: { icon: Send, tone: 'approve', defaultTitle: 'Trình duyệt', iconClass: 'rotate-[-20deg]' },
  expire: { icon: PowerOff, tone: 'danger', defaultTitle: 'Hết hiệu lực' },
};

export function ActionIconButton(props: ActionIconButtonProps) {
  const { action, onClick, title, className = '', iconSize = 4, disabled = false } = props;
  const config = actionConfig[action];
  if (!config) return null;
  
  const { icon: Icon, tone, defaultTitle, iconClass = '' } = config;

  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${rowIconCls(undefined, tone)} ${disabled ? '' : 'active:scale-95'} ${className}`}
      title={disabled ? (title || defaultTitle) + " (Không khả dụng)" : (title || defaultTitle)}
    >
      <Icon className={`w-${iconSize} h-${iconSize} ${iconClass}`} />
    </button>
  );
}
