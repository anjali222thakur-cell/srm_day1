import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { mockTeachers, mockPTMSlots } from '@/src/lib/mock-data';
import { Teacher, PTMSlot } from '@/src/types';
import { UserCheck, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function PTMScheduler() {
  const [selectedTeacher, setSelectedTeacher] = React.useState<string>('all');
  const [bookingSlot, setBookingSlot] = React.useState<PTMSlot | null>(null);
  const [isBooked, setIsBooked] = React.useState(false);

  const filteredSlots = selectedTeacher === 'all' 
    ? mockPTMSlots 
    : mockPTMSlots.filter(slot => slot.teacherName === selectedTeacher);

  const handleBook = () => {
    // In a real app, this would be an API call
    setIsBooked(true);
    setTimeout(() => {
      setBookingSlot(null);
      setIsBooked(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">PTM Booking Portal</h2>
          <p className="text-gray-500">Secure your slot with teachers for the upcoming Spring PTM.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-500">Filter by Teacher:</span>
          <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
            <SelectTrigger className="w-[200px] bg-white">
              <SelectValue placeholder="Select Teacher" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Teachers</SelectItem>
              {mockTeachers.map(t => (
                <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Teachers List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-primary" />
            Available Teachers
          </h3>
          <div className="space-y-3">
            {mockTeachers.map((teacher) => (
              <Card key={teacher.id} className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4 flex items-center gap-4">
                  <Avatar className="h-12 w-12 ring-2 ring-primary/10">
                    <AvatarImage src={teacher.avatar} />
                    <AvatarFallback>{teacher.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-gray-900">{teacher.name}</h4>
                    <p className="text-xs text-gray-500">{teacher.subject}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Slots Grid */}
        <div className="lg:col-span-2">
          <Card className="border-none shadow-lg bg-white/50 backdrop-blur-sm h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Available Time Slots
              </CardTitle>
              <CardDescription>Select a slot to book your 15-minute session.</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px] pr-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AnimatePresence mode="popLayout">
                    {filteredSlots.map((slot) => (
                      <motion.div
                        key={slot.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                      >
                        <Card className={`relative overflow-hidden border-2 transition-all ${
                          slot.isBooked 
                            ? 'bg-gray-50 border-gray-100 opacity-60' 
                            : 'bg-white border-primary/5 hover:border-primary/30 hover:shadow-lg cursor-pointer'
                        }`}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-3">
                              <Badge variant={slot.isBooked ? "secondary" : "default"} className="text-[10px]">
                                {slot.isBooked ? 'Booked' : 'Available'}
                              </Badge>
                              <span className="text-xs font-mono font-bold text-primary">
                                {slot.startTime}
                              </span>
                            </div>
                            
                            <h4 className="font-bold text-gray-900">{slot.teacherName}</h4>
                            <p className="text-xs text-gray-500 mb-4">{slot.subject}</p>

                            {!slot.isBooked && (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button size="sm" className="w-full" onClick={() => setBookingSlot(slot)}>
                                    Book Slot
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Confirm PTM Booking</DialogTitle>
                                    <DialogDescription>
                                      You are booking a 15-minute slot with {slot.teacherName} for {slot.subject}.
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="py-4 space-y-4">
                                    <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
                                      <Clock className="w-8 h-8 text-primary" />
                                      <div>
                                        <p className="text-sm font-bold text-primary">{slot.startTime} - {slot.endTime}</p>
                                        <p className="text-xs text-gray-500">April 25, 2026</p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
                                      <AlertCircle className="w-4 h-4" />
                                      Please arrive 5 minutes before your scheduled time.
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    {isBooked ? (
                                      <Button disabled className="w-full bg-green-600">
                                        <CheckCircle2 className="w-4 h-4 mr-2" />
                                        Booking Confirmed!
                                      </Button>
                                    ) : (
                                      <Button onClick={handleBook} className="w-full">Confirm Booking</Button>
                                    )}
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                            )}

                            {slot.isBooked && (
                              <div className="text-xs text-gray-400 italic flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                This slot is no longer available
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
