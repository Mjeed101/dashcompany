'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet as WalletIcon, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
}

export default function WalletPage() {
  const { t } = useLanguage();
  const [balance] = useState(42850);
  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'credit',
      amount: 5000,
      description: 'Payment received from invoice #INV-00145',
      date: '2024-02-10',
    },
    {
      id: '2',
      type: 'debit',
      amount: 1250,
      description: 'Maintenance service payment',
      date: '2024-02-09',
    },
    {
      id: '3',
      type: 'credit',
      amount: 3500,
      description: 'Payment received from invoice #INV-00144',
      date: '2024-02-08',
    },
    {
      id: '4',
      type: 'debit',
      amount: 850,
      description: 'Parts purchase',
      date: '2024-02-07',
    },
    {
      id: '5',
      type: 'credit',
      amount: 7200,
      description: 'Payment received from invoice #INV-00143',
      date: '2024-02-06',
    },
    {
      id: '6',
      type: 'debit',
      amount: 2200,
      description: 'Equipment repair',
      date: '2024-02-05',
    },
    {
      id: '7',
      type: 'credit',
      amount: 4100,
      description: 'Payment received from invoice #INV-00142',
      date: '2024-02-04',
    },
    {
      id: '8',
      type: 'debit',
      amount: 950,
      description: 'Office supplies',
      date: '2024-02-03',
    },
  ]);

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden">
      <div className="flex-shrink-0">
        <h1 className="text-3xl font-bold tracking-tight">{t.wallet.title}</h1>
      </div>

      <Card className="bg-gradient-to-br from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 text-white border-0 flex-shrink-0">
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 text-white">
            <WalletIcon className="h-5 w-5" />
            {t.wallet.balance}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-4xl font-bold">${balance.toLocaleString()}</p>
          <p className="text-blue-100 mt-2 text-sm">Available balance</p>
        </CardContent>
      </Card>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardHeader className="flex-shrink-0">
          <CardTitle>{t.wallet.lastTransactions}</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          {transactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <p className="text-muted-foreground">{t.wallet.noTransactions}</p>
            </div>
          ) : (
            <div className="h-full space-y-3 overflow-y-auto">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-start justify-between border-b pb-3 last:border-0 last:pb-0"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className={`rounded-full p-2 ${
                        transaction.type === 'credit'
                          ? 'bg-green-100 dark:bg-green-950'
                          : 'bg-red-100 dark:bg-red-950'
                      }`}
                    >
                      {transaction.type === 'credit' ? (
                        <ArrowDownCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <ArrowUpCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{transaction.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(transaction.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p
                      className={`text-sm font-semibold ${
                        transaction.type === 'credit'
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {transaction.type === 'credit' ? '+' : '-'}$
                      {transaction.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
