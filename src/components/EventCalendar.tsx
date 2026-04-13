import * as React from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockEvents } from '@/src/lib/mock-data';
import { SchoolEvent } from '@/src/types';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, MapPin, Info } from 'lucide-react';
import { motion } from 'motion/react';

export function EventCalendar() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [selectedEvent, setSelectedEvent] = React.useState<SchoolEvent | null>(null);

  const eventDates = mockEvents.map(event => event.date.toDateString());

  const handleDateSelect = (newDate: Date | undefined) => {
    setDate(newDate);
    if (newDate) {
      const event = mockEvents.find(e => e.date.toDateString() === newDate.toDateString());
      setSelectedEvent(event || null);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="md:col-span-1 border-none shadow-lg bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <CalendarIcon className="w-5 h-5" />
            School Calendar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleDateSelect}
            className="rounded-md border shadow-sm bg-white"
            modifiers={{
              hasEvent: (date) => eventDates.includes(date.toDateString())
            }}
            modifiersClassNames={{
              hasEvent: "bg-primary/10 text-primary font-bold border-b-2 border-primary"
            }}
          />
        </CardContent>
      </Card>

      <Card className="md:col-span-2 border-none shadow-lg bg-white/50 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-primary/5">
          <CardTitle className="text-primary">
            {date ? format(date, 'MMMM d, yyyy') : 'Select a date'}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {selectedEvent ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">{selectedEvent.title}</h3>
                <Badge variant={
                  selectedEvent.type === 'ptm' ? 'destructive' :
                  selectedEvent.type === 'holiday' ? 'secondary' : 
                  selectedEvent.type === 'fun' ? 'outline' : 'default'
                } className={`capitalize ${selectedEvent.type === 'fun' ? 'bg-pink-100 text-pink-600 border-pink-200' : ''}`}>
                  {selectedEvent.type}
                </Badge>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                {selectedEvent.description}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                {selectedEvent.location && (
                  <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
                    <MapPin className="w-4 h-4" />
                    {selectedEvent.location}
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
                  <Info className="w-4 h-4" />
                  {selectedEvent.type.toUpperCase()}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <CalendarIcon className="w-12 h-12 mb-4 opacity-20" />
              <p>No events scheduled for this day.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
