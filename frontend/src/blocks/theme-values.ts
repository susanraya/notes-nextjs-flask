import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  AuthForm: {
    error: "text-[12px] text-red-600",
    field: "flex flex-col gap-[6px]",
    form: "flex flex-col gap-[20px]",
    input:
      "h-[40px] w-full px-[10px] text-[16px] bg-[var(--brand-surface)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    label: "text-[14px] text-[var(--brand-fg-muted)]",
    link: "text-[14px] text-[var(--brand-fg-muted)] underline underline-offset-4 transition-colors duration-[100ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    notice: "text-[12px] text-[var(--brand-fg-muted)]",
    root: "w-full max-w-[640px] mx-auto bg-[var(--brand-bg)] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)] flex flex-col gap-[20px] p-[20px] border border-[var(--brand-border)] rounded-[12px]",
    sso: "flex flex-col gap-[8px] pt-[20px] border-t border-[var(--brand-border)]",
    ssoButton:
      "h-[40px] w-full px-[20px] text-[14px] rounded-full bg-[var(--brand-surface)] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    submit:
      "h-[40px] w-full px-[20px] text-[16px] rounded-full bg-[var(--brand-primary)] text-[var(--brand-bg)] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    title:
      "text-[20px] font-semibold text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
  },
  DataForm: {
    actions:
      "flex items-center justify-end gap-[8px] pt-[20px] border-t border-[var(--brand-border)]",
    checkbox:
      "h-[16px] w-[16px] rounded-[4px] border border-[var(--brand-border)] bg-[var(--brand-surface)] accent-[var(--brand-primary)] transition-colors duration-[100ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    error: "text-[12px] text-red-600",
    field: "flex flex-col gap-[6px]",
    input:
      "h-[40px] w-full px-[10px] text-[16px] bg-[var(--brand-surface)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    label: "text-[14px] text-[var(--brand-fg-muted)]",
    notice: "text-[12px] text-[var(--brand-fg-muted)]",
    root: "w-full max-w-[640px] mx-auto bg-[var(--brand-bg)] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)] flex flex-col gap-[20px] p-[20px] border border-[var(--brand-border)] rounded-[12px]",
    select:
      "h-[40px] w-full px-[10px] text-[16px] bg-[var(--brand-surface)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    submit:
      "h-[40px] px-[20px] text-[16px] rounded-full bg-[var(--brand-primary)] text-[var(--brand-bg)] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    textarea:
      "w-full min-h-[120px] p-[10px] text-[16px] bg-[var(--brand-surface)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
  },
  DataList: {
    action:
      "h-[32px] px-[10px] text-[14px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-fg)] transition-colors duration-[100ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    badge:
      "inline-flex items-center px-[10px] py-[4px] text-[12px] rounded-full bg-[var(--brand-primary)] text-[var(--brand-bg)]",
    empty:
      "p-[20px] text-center text-[14px] text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[12px]",
    error: "p-[10px] text-[14px] text-red-600",
    image: "h-[40px] w-[40px] rounded-[12px] object-cover border border-[var(--brand-border)]",
    item: "flex items-center gap-[10px] p-[10px] bg-[var(--brand-surface)] transition-colors duration-[100ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    itemMeta: "ml-auto text-[12px] text-[var(--brand-fg-muted)]",
    itemSubtitle: "text-[14px] text-[var(--brand-fg-muted)]",
    itemTitle:
      "text-[16px] font-medium text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    list: "flex flex-col border border-[var(--brand-border)] rounded-[12px] overflow-hidden divide-y divide-[var(--brand-border)]",
    root: "w-full max-w-[640px] mx-auto bg-[var(--brand-bg)] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)] flex flex-col gap-[20px]",
    search:
      "h-[40px] w-full px-[10px] text-[14px] bg-[var(--brand-surface)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    skeleton:
      "h-[40px] rounded-[12px] bg-[var(--brand-surface)] animate-pulse motion-reduce:animate-none",
  },
  DataTable: {
    cell: "px-[10px] py-[8px] text-[14px] text-[var(--brand-fg)] align-middle",
    empty: "px-[10px] py-[20px] text-center text-[14px] text-[var(--brand-fg-muted)]",
    error: "px-[10px] py-[8px] text-[14px] text-red-600",
    filter:
      "h-[40px] px-[10px] text-[14px] bg-[var(--brand-bg)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    head: "bg-[var(--brand-surface)] border-b border-[var(--brand-border)]",
    headCell:
      "px-[10px] py-[8px] text-left text-[12px] font-medium text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-heading)]",
    pageButton:
      "h-[32px] min-w-[32px] px-[10px] text-[14px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-fg)] transition-colors duration-[100ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] disabled:opacity-50",
    pagination: "flex items-center justify-end gap-[6px] p-[8px]",
    root: "w-full max-w-[640px] mx-auto bg-[var(--brand-bg)] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)] text-[16px] flex flex-col gap-[20px]",
    row: "border-b border-[var(--brand-border)] transition-colors duration-[100ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    search:
      "flex-1 h-[40px] px-[10px] text-[14px] bg-[var(--brand-bg)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[150ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    skeleton:
      "h-[20px] my-[6px] rounded-[12px] bg-[var(--brand-surface)] animate-pulse motion-reduce:animate-none",
    table:
      "w-full border-collapse border border-[var(--brand-border)] rounded-[12px] overflow-hidden text-[14px]",
    toolbar:
      "flex items-center gap-[8px] p-[8px] border border-[var(--brand-border)] rounded-[12px] bg-[var(--brand-surface)]",
  },
};
