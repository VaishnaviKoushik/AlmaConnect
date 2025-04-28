
import Image from 'next/image';
import {Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {CalendarDays, Lightbulb} from 'lucide-react';

const upcomingEvents = [
  {
    id: 1,
    title: 'Alumni Reunion 2024',
    date: 'October 27, 2024',
    time: '6:00 PM - 10:00 PM',
    location: 'Grand Ballroom, City Convention Center',
    description: 'Reconnect with old friends and faculty at our annual Alumni Reunion. Enjoy dinner, music, and networking opportunities.',
    imageUrl: 'https://picsum.photos/800/400',
  },
  {
    id: 2,
    title: 'Tech Industry Talk',
    date: 'November 15, 2024',
    time: '7:00 PM - 9:00 PM',
    location: 'Online Webinar',
    description: 'Join leading tech experts from our alumni community as they discuss the latest trends and innovations in the tech industry.',
    imageUrl: 'https://picsum.photos/800/400',
  },
];

const initiatives = [
  {
    id: 1,
    title: 'Alumni Mentorship Program',
    description: 'Help guide current students by sharing your professional experiences and insights. Become a mentor and make a lasting impact.',
    imageUrl: 'https://picsum.photos/800/400',
  },
  {
    id: 2,
    title: 'Scholarship Fund',
    description: 'Contribute to the Alumni Scholarship Fund and support deserving students in achieving their academic goals.',
    imageUrl: 'https://picsum.photos/800/400',
  },
];

export default function Home() {
  return (
    <div className="container mx-auto py-10">
      <section className="mb-12">
        <h1 className="text-3xl font-semibold mb-4 text-primary">Welcome to AlumniConnect</h1>
        <p className="text-muted-foreground">
          AlumniConnect is a platform dedicated to fostering connections between alumni, providing networking opportunities,
          and showcasing the achievements and initiatives of our esteemed graduates. Stay informed, get involved, and reconnect
          with your alma mater.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 flex items-center text-secondary">
          <CalendarDays className="mr-2 h-5 w-5"/>
          Upcoming Events
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <Card key={event.id}>
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription>
                  {event.date} | {event.time}
                </CardDescription>
              </CardHeader>
              <Image
                src={event.imageUrl}
                alt={event.title}
                width={800}
                height={400}
                className="w-full h-48 object-cover rounded-md"
              />
              <CardContent className="py-4">
                <p className="text-sm text-muted-foreground">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4 flex items-center text-secondary">
          <Lightbulb className="mr-2 h-5 w-5"/>
          Initiatives
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {initiatives.map((initiative) => (
            <Card key={initiative.id}>
              <Image
                src={initiative.imageUrl}
                alt={initiative.title}
                width={800}
                height={400}
                className="w-full h-48 object-cover rounded-md"
              />
              <CardHeader>
                <CardTitle>{initiative.title}</CardTitle>
              </CardHeader>
              <CardContent className="py-4">
                <p className="text-sm text-muted-foreground">{initiative.description}</p>
              </CardContent>
              <CardFooter>
                <Button className="bg-accent text-primary-foreground hover:bg-accent-foreground hover:text-primary">Learn More</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

