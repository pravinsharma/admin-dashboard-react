import { useState } from 'react';
import { Calendar } from '../components/ui/Calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { format } from 'date-fns';
import { Plus, Clock, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { toast } from 'sonner';

const mockEvents = [
  { id: 1, title: 'Team Sync', date: new Date(), time: '10:00 AM', location: 'Zoom', color: 'bg-blue-500' },
  { id: 2, title: 'Project Review', date: new Date(), time: '02:00 PM', location: 'Meeting Room A', color: 'bg-purple-500' },
  { id: 3, title: 'Product Launch', date: new Date(new Date().setDate(new Date().getDate() + 2)), time: '09:00 AM', location: 'Main Hall', color: 'bg-green-500' },
];

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const selectedDateEvents = mockEvents.filter(
    (event) => date && format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Calendar</h2>
          <p className="text-muted-foreground">Manage your schedule and upcoming events.</p>
        </div>
        <Button onClick={() => toast.info('New Event form coming soon')}>
           <Plus className="mr-2 h-4 w-4" /> Add Event
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Schedule</CardTitle>
            <CardDescription>Select a date to view or add events.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border shadow"
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>
               {date ? format(date, 'MMMM do, yyyy') : 'Select a date'}
            </CardTitle>
            <CardDescription>Events for the selected day.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {selectedDateEvents.length > 0 ? (
                selectedDateEvents.map((event) => (
                  <div key={event.id} className="flex items-start gap-4 p-3 rounded-lg border bg-card hover:shadow-md transition-shadow">
                    <div className={cn("w-1 self-stretch rounded-full", event.color)} />
                    <div className="flex-1 space-y-1">
                      <div className="font-semibold">{event.title}</div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                           <Clock size={12} />
                           {event.time}
                        </div>
                        <div className="flex items-center gap-1">
                           <MapPin size={12} />
                           {event.location}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center text-muted-foreground">
                   <Clock className="h-10 w-10 mb-2 opacity-20" />
                   <p>No events scheduled for this day.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Helper to inject cn if needed in the file or just use the import
import { cn } from '../utils/cn';
