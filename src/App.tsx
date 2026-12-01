import { BlogEntry, type BlogEntryProps } from './BlogEntry'

export const App = () => {
  const entries: Array<BlogEntryProps> = [
    {
      title: 'Team Members',
      body: 'Ignacio Gonzalez, Amanda Milovich, and Santiago Rached Alverez',
    },
    {
      title: 'Project Overview',
      body: "Exercise Tracker monitors the user's movements to allow them to perform exercises and be rated on how well the exercises are completed. It will take in desired reps and rest periods and help the user track the number of completed reps and time their rests. After the exercise, the program will tell the user how well it was performed. The program can scan the user's weights to automatically fill in what weight is being used. Common sense checking is performed to make sure exercises are feasible.",
    },
    {
      title: 'Week 1 Progress',
      body: "Beginning tasks have been divided. Santiago and Ignacio will work on the back end, based on Santiago's prior work. Amanda will handle the front end.",
      date: '08/30/2026',
    },
    {
      title: 'Week 2 Progress',
      body: 'Github has been set up. All members have been added. Basic scaffolding work has begun for both front and back end.',
      date: '09/06/2026',
    },
    {
      title: 'Week 4 Progress',
      body: 'Santiago and Ignacio have made significant progress on implementing AprilTags and computer vision.',
      date: '09/20/2026',
    },
    {
      title: 'Week 5 Progress',
      body: 'Computer vision is mostly integrated. App has been electronized and front end has most basic functions but still needs to be made to look professional.',
      date: '',
    },
    {
      title: 'Week 7 Progress',
      body: 'Back-end application is almost complete. Amanda begins work on database. Work begins on SRS document. ',
      date: '10/11/2026',
    },
    {
      title: 'Week 12 Progress',
      body: 'Work on application front and back end has been completed. Database has been made obsolete.',
      date: '11/08/2026',
    },
    {
      title: 'Week 15 Progress',
      body: 'SRS document has been completed. All requirements satisfied.',
      date: '11/29/2026',
    },
  ]
  return (
    <div className="flex flex-col p-4 gap-4 bg-amber-100 h-full min-h-screen">
      {entries.map((entry) => (
        <BlogEntry {...entry} />
      ))}
    </div>
  )
}
