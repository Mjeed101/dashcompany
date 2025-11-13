'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, LayoutGrid, List, Paperclip } from 'lucide-react';

interface Ticket {
  id: string;
  ticketNumber: string;
  problem: string;
  description: string;
  status: 'open' | 'pending' | 'closed';
  date: string;
  attachments?: string[];
}

export default function SupportPage() {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: '1',
      ticketNumber: 'TICKET-001',
      problem: 'Engine warning light issue',
      description: 'The check engine light is on after recent service',
      status: 'open',
      date: '2024-02-10',
    },
    {
      id: '2',
      ticketNumber: 'TICKET-002',
      problem: 'Invoice discrepancy',
      description: 'Need clarification on invoice #INV-00143 charges',
      status: 'pending',
      date: '2024-02-08',
    },
    {
      id: '3',
      ticketNumber: 'TICKET-003',
      problem: 'Schedule maintenance appointment',
      description: 'Need to schedule 50,000 km maintenance for Toyota Camry',
      status: 'closed',
      date: '2024-02-05',
    },
  ]);

  const [formData, setFormData] = useState({
    problem: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTicket: Ticket = {
      id: Date.now().toString(),
      ticketNumber: `TICKET-${String(tickets.length + 1).padStart(3, '0')}`,
      problem: formData.problem,
      description: formData.description,
      status: 'open',
      date: new Date().toISOString().split('T')[0],
    };
    setTickets([newTicket, ...tickets]);
    setFormData({ problem: '', description: '' });
    setIsAddDialogOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-400';
      case 'closed':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden">
      <div className="flex items-center justify-between flex-shrink-0">
        <h1 className="text-3xl font-bold tracking-tight">{t.support.title}</h1>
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
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                {t.support.newTicket}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{t.support.createTicket}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="problem">{t.support.problem}</Label>
                  <Input
                    id="problem"
                    value={formData.problem}
                    onChange={(e) =>
                      setFormData({ ...formData, problem: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">{t.support.description}</Label>
                  <Textarea
                    id="description"
                    rows={5}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="attachments">{t.support.attachments}</Label>
                  <div className="flex items-center gap-2">
                    <Input id="attachments" type="file" multiple />
                    <Paperclip className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                <div className="flex gap-2 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsAddDialogOpen(false);
                      setFormData({ problem: '', description: '' });
                    }}
                  >
                    {t.cars.cancel}
                  </Button>
                  <Button type="submit">{t.support.createTicket}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {tickets.length === 0 ? (
        <Card className="flex-1">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">{t.support.noTickets}</p>
          </CardContent>
        </Card>
      ) : viewMode === 'grid' ? (
        <div className="flex-1 overflow-y-auto pr-2">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tickets.map((ticket) => (
            <Card key={ticket.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{ticket.ticketNumber}</CardTitle>
                  <Badge className={getStatusColor(ticket.status)}>
                    {t.support[ticket.status as keyof typeof t.support]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-semibold">{ticket.problem}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {ticket.description}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(ticket.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </CardContent>
            </Card>
          ))}
          </div>
        </div>
      ) : (
        <Card className="flex-1 flex flex-col overflow-hidden">
          <CardContent className="p-0 flex-1 overflow-hidden">
            <div className="h-full divide-y overflow-y-auto">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-start justify-between p-4 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="font-semibold">{ticket.ticketNumber}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(ticket.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="font-medium">{ticket.problem}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {ticket.description}
                      </p>
                    </div>
                  </div>
                  <Badge className={`${getStatusColor(ticket.status)} ml-4`}>
                    {t.support[ticket.status as keyof typeof t.support]}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
