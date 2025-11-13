'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, LayoutGrid, List, Edit, Trash2 } from 'lucide-react';

interface Car {
  id: string;
  company: string;
  model: string;
  year: string;
  mileage: string;
  vin: string;
  plateLetters: string;
  plateNumbers: string;
}

export default function CarsPage() {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [cars, setCars] = useState<Car[]>([
    {
      id: '1',
      company: 'Toyota',
      model: 'Camry',
      year: '2022',
      mileage: '45000',
      vin: '1HGBH41JXMN109186',
      plateLetters: 'ABC',
      plateNumbers: '1234',
    },
    {
      id: '2',
      company: 'Honda',
      model: 'Accord',
      year: '2023',
      mileage: '12000',
      vin: '2HGBH41JXMN109187',
      plateLetters: 'XYZ',
      plateNumbers: '5678',
    },
  ]);

  const [formData, setFormData] = useState<Omit<Car, 'id'>>({
    company: '',
    model: '',
    year: '',
    mileage: '',
    vin: '',
    plateLetters: '',
    plateNumbers: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCar) {
      setCars(cars.map((car) => (car.id === editingCar.id ? { ...formData, id: editingCar.id } : car)));
      setEditingCar(null);
    } else {
      setCars([...cars, { ...formData, id: Date.now().toString() }]);
    }
    setFormData({
      company: '',
      model: '',
      year: '',
      mileage: '',
      vin: '',
      plateLetters: '',
      plateNumbers: '',
    });
    setIsAddDialogOpen(false);
  };

  const handleEdit = (car: Car) => {
    setEditingCar(car);
    setFormData(car);
    setIsAddDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setCars(cars.filter((car) => car.id !== id));
  };

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden">
      <div className="flex items-center justify-between flex-shrink-0">
        <h1 className="text-3xl font-bold tracking-tight">{t.cars.title}</h1>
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
                {t.cars.addCar}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {editingCar ? t.cars.editCar : t.cars.addNewCar}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="company">{t.cars.company}</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="model">{t.cars.model}</Label>
                  <Input
                    id="model"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">{t.cars.year}</Label>
                  <Input
                    id="year"
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mileage">{t.cars.mileage}</Label>
                  <Input
                    id="mileage"
                    type="number"
                    value={formData.mileage}
                    onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="vin">{t.cars.vin}</Label>
                  <Input
                    id="vin"
                    value={formData.vin}
                    onChange={(e) => setFormData({ ...formData, vin: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="plateLetters">{t.cars.plateLetters}</Label>
                    <Input
                      id="plateLetters"
                      value={formData.plateLetters}
                      onChange={(e) => setFormData({ ...formData, plateLetters: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="plateNumbers">{t.cars.plateNumbers}</Label>
                    <Input
                      id="plateNumbers"
                      value={formData.plateNumbers}
                      onChange={(e) => setFormData({ ...formData, plateNumbers: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsAddDialogOpen(false);
                      setEditingCar(null);
                      setFormData({
                        company: '',
                        model: '',
                        year: '',
                        mileage: '',
                        vin: '',
                        plateLetters: '',
                        plateNumbers: '',
                      });
                    }}
                  >
                    {t.cars.cancel}
                  </Button>
                  <Button type="submit">{t.cars.save}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {cars.length === 0 ? (
        <Card className="flex-1">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">{t.cars.noCars}</p>
          </CardContent>
        </Card>
      ) : viewMode === 'grid' ? (
        <div className="flex-1 overflow-y-auto pr-2">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <Card key={car.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{car.company} {car.model}</span>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(car)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(car.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t.cars.year}:</span>
                  <span className="font-medium">{car.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t.cars.mileage}:</span>
                  <span className="font-medium">{Number(car.mileage).toLocaleString()} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t.cars.vin}:</span>
                  <span className="font-medium font-mono text-xs">{car.vin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t.cars.plate}:</span>
                  <span className="font-medium">{car.plateLetters} {car.plateNumbers}</span>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        </div>
      ) : (
        <Card className="flex-1 flex flex-col overflow-hidden">
          <CardContent className="p-0 flex-1 overflow-hidden">
            <div className="h-full divide-y overflow-y-auto">
              {cars.map((car) => (
                <div key={car.id} className="flex items-center justify-between p-4 hover:bg-accent/50 transition-colors">
                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="font-medium">{car.company} {car.model}</p>
                      <p className="text-sm text-muted-foreground">{car.year}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.cars.mileage}</p>
                      <p className="font-medium">{Number(car.mileage).toLocaleString()} km</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.cars.vin}</p>
                      <p className="font-medium font-mono text-xs">{car.vin}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.cars.plate}</p>
                      <p className="font-medium">{car.plateLetters} {car.plateNumbers}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 ml-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(car)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(car.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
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
