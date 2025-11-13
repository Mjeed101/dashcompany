'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutGrid, List, Printer } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  amount: number;
  description: string;
  carInfo: string;
}

export default function InvoicesPage() {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [invoices] = useState<Invoice[]>([
    {
      id: '1',
      invoiceNumber: 'INV-00001',
      date: '2024-01-15',
      amount: 1250,
      description: 'Oil change and tire rotation',
      carInfo: 'Toyota Camry - ABC 1234',
    },
    {
      id: '2',
      invoiceNumber: 'INV-00002',
      date: '2024-01-20',
      amount: 3500,
      description: 'Brake system repair',
      carInfo: 'Honda Accord - XYZ 5678',
    },
    {
      id: '3',
      invoiceNumber: 'INV-00003',
      date: '2024-02-05',
      amount: 850,
      description: 'Regular maintenance',
      carInfo: 'Toyota Camry - ABC 1234',
    },
    {
      id: '4',
      invoiceNumber: 'INV-00004',
      date: '2024-02-12',
      amount: 2200,
      description: 'Engine diagnostics and repair',
      carInfo: 'Honda Accord - XYZ 5678',
    },
  ]);

  const handlePrint = (invoice: Invoice) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Invoice ${invoice.invoiceNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            .header { text-align: center; margin-bottom: 40px; }
            .header h1 { margin: 0; color: #333; }
            .invoice-info { margin-bottom: 30px; }
            .invoice-info p { margin: 5px 0; }
            .details { border-top: 2px solid #333; padding-top: 20px; }
            .details table { width: 100%; border-collapse: collapse; }
            .details th, .details td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
            .total { text-align: right; margin-top: 30px; font-size: 1.2em; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>CarFleet</h1>
            <p>Fleet Management System</p>
          </div>
          <div class="invoice-info">
            <p><strong>Invoice Number:</strong> ${invoice.invoiceNumber}</p>
            <p><strong>Date:</strong> ${new Date(invoice.date).toLocaleDateString()}</p>
            <p><strong>Car:</strong> ${invoice.carInfo}</p>
          </div>
          <div class="details">
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>${invoice.description}</td>
                  <td>$${invoice.amount.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="total">
            Total: $${invoice.amount.toLocaleString()}
          </div>
        </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden">
      <div className="flex items-center justify-between flex-shrink-0">
        <h1 className="text-3xl font-bold tracking-tight">{t.invoices.title}</h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setViewMode('list')}
            className={viewMode === 'list' ? 'bg-accent' : ''}
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setViewMode('grid')}
            className={viewMode === 'grid' ? 'bg-accent' : ''}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {invoices.length === 0 ? (
        <Card className="flex-1">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">{t.invoices.noInvoices}</p>
          </CardContent>
        </Card>
      ) : viewMode === 'grid' ? (
        <div className="flex-1 overflow-y-auto pr-2">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {invoices.map((invoice) => (
            <Card key={invoice.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-lg">{invoice.invoiceNumber}</span>
                  <Badge variant="secondary">Paid</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.invoices.date}:</span>
                    <span className="font-medium">
                      {new Date(invoice.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.invoices.amount}:</span>
                    <span className="font-semibold text-lg">
                      ${invoice.amount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">{t.invoices.description}:</p>
                    <p className="text-sm">{invoice.description}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Car:</p>
                    <p className="text-sm font-medium">{invoice.carInfo}</p>
                  </div>
                </div>
                <Button
                  className="w-full"
                  variant="outline"
                  onClick={() => handlePrint(invoice)}
                >
                  <Printer className="h-4 w-4 mr-2" />
                  {t.invoices.print}
                </Button>
              </CardContent>
            </Card>
          ))}
          </div>
        </div>
      ) : (
        <Card className="flex-1 flex flex-col overflow-hidden">
          <CardContent className="p-0 flex-1 overflow-hidden">
            <div className="h-full divide-y overflow-y-auto">
              {invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-4 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="font-semibold">{invoice.invoiceNumber}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(invoice.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm">{invoice.description}</p>
                      <p className="text-sm text-muted-foreground">{invoice.carInfo}</p>
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-4">
                      <div className="text-right">
                        <p className="font-semibold text-lg">
                          ${invoice.amount.toLocaleString()}
                        </p>
                        <Badge variant="secondary" className="mt-1">Paid</Badge>
                      </div>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handlePrint(invoice)}
                      >
                        <Printer className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
