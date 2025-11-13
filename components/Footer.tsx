'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export function Footer() {
  const { isRTL } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 px-4 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-basic)' }}>
            © {currentYear} {isRTL ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
          </span>
        </div>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <span>{isRTL ? 'نظام إدارة الأساطيل' : 'Fleet Management System'}</span>
        </div>
      </div>
    </footer>
  );
}
