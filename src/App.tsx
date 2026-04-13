import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EventCalendar } from '@/src/components/EventCalendar';
import { UpcomingEventsList } from '@/src/components/UpcomingEventsList';
import { PTMScheduler } from '@/src/components/PTMScheduler';
import { GraduationCap, Calendar, Users, Bell, Search, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] text-gray-900 font-sans selection:bg-primary/20">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-2 rounded-xl shadow-lg shadow-primary/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-xl font-black tracking-tighter text-primary">EduSync</span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="text-primary font-bold">Dashboard</a>
            <a href="#" className="hover:text-primary transition-colors">Resources</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-primary transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-blue-600 shadow-inner"></div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-2">
            Welcome back, <span className="text-primary">Parent</span>
          </h1>
          <p className="text-gray-500 text-lg">Stay updated with your child's school life and upcoming events.</p>
        </motion.div>

        <Tabs defaultValue="events" className="space-y-8">
          <div className="flex items-center justify-between border-b pb-1">
            <TabsList className="bg-transparent h-auto p-0 gap-8">
              <TabsTrigger 
                value="events" 
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 pb-3 text-lg font-bold text-gray-400 transition-all"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Events & Calendar
              </TabsTrigger>
              <TabsTrigger 
                value="ptm" 
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 pb-3 text-lg font-bold text-gray-400 transition-all"
              >
                <Users className="w-5 h-5 mr-2" />
                PTM Booking
              </TabsTrigger>
            </TabsList>
            
            <button className="hidden md:flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary transition-colors">
              <Settings className="w-4 h-4" />
              Preferences
            </button>
          </div>

          <TabsContent value="events" className="mt-0 outline-none">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <EventCalendar />
              </div>
              <div className="lg:col-span-1">
                <UpcomingEventsList />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ptm" className="mt-0 outline-none">
            <PTMScheduler />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="mt-20 border-t bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-6 h-6 text-primary" />
                <span className="text-xl font-black tracking-tighter text-primary">EduSync</span>
              </div>
              <p className="text-gray-500 max-w-sm">
                Empowering parents and schools through seamless communication and organized scheduling.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-primary">School Website</a></li>
                <li><a href="#" className="hover:text-primary">Student Portal</a></li>
                <li><a href="#" className="hover:text-primary">Academic Calendar</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-primary">Help Center</a></li>
                <li><a href="#" className="hover:text-primary">Contact Admin</a></li>
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-gray-400">
            © 2026 EduSync School Management System. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
