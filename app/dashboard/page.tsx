'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, FileText, Wallet, Headphones } from 'lucide-react';

const mockInvoices = Array.from({ length: 20 }, (_, i) => ({
  id: `INV-${String(i + 1).padStart(5, '0')}`,
  date: new Date(2024, 0, Math.floor(Math.random() * 28) + 1).toLocaleDateString('en-US'),
  amount: Math.floor(Math.random() * 5000) + 500,
  description: `Service ${i + 1}`,
}));

export default function DashboardPage() {
  const { t, isRTL } = useLanguage();

  const stats = [
    {
      title: t.dashboard.totalCars,
      value: '24',
      icon: Car,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-950',
    },
    {
      title: t.dashboard.totalInvoices,
      value: '156',
      icon: FileText,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-950',
    },
    {
      title: t.dashboard.balance,
      value: '$42,850',
      icon: Wallet,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-950',
    },
    {
      title: t.dashboard.totalTickets,
      value: '8',
      icon: Headphones,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-950',
    },
  ];

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden">
      <div className="flex-shrink-0">
        <h1 className="text-3xl font-bold tracking-tight">{t.nav.dashboard}</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 flex-shrink-0">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardHeader className="flex-shrink-0">
          <CardTitle>{t.dashboard.lastInvoices}</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <div className="h-full space-y-3 overflow-y-auto pr-2">
            {mockInvoices.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{invoice.id}</p>
                    <p className="text-xs text-muted-foreground">{invoice.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">${invoice.amount.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{invoice.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
