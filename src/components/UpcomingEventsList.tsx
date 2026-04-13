import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockEvents } from '@/src/lib/mock-data';
import { format } from 'date-fns';
import { CalendarDays, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export function UpcomingEventsList() {
  const sortedEvents = [...mockEvents].sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <Card className="border-none shadow-lg bg-white/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <CalendarDays className="w-5 h-5" />
          Upcoming Highlights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {sortedEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white transition-all cursor-pointer border border-transparent hover:border-primary/10 hover:shadow-md"
          >
            <div className="flex flex-col items-center justify-center w-14 h-14 rounded-lg bg-primary/5 text-primary">
              <span className="text-xs font-bold uppercase">{format(event.date, 'MMM')}</span>
              <span className="text-xl font-black">{format(event.date, 'dd')}</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-gray-900 truncate group-hover:text-primary transition-colors">
                {event.title}
              </h4>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className="text-[10px] h-5 px-1.5 capitalize">
                  {event.type}
                </Badge>
                {event.location && (
                  <span className="text-xs text-gray-500 truncate">
                    @ {event.location}
                  </span>
                )}
              </div>
            </div>

            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
