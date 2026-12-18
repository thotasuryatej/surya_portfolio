import { defineProject } from '../schema';

// Facts from the PAT Remote firmware repo (first commit 2026-12-01, version 2.0.6; screenshots from 2026-11-30)
// and the day-by-day LinkedIn build log (from 8 Dec 2026; Day 9 compares it with the app). This is a product that is being launched, so the page says
// WHAT problem it solves and never HOW: no protocols, API, pairing or security details.
// The pictures are real screenshots captured from the remote over USB on 15 Dec 2026.
const img = (name: string) => `/media/projects/pat-remote/${name}.webp`;
export default defineProject({
  slug: 'pat-remote',
  title: 'PAT Remote — Handheld Smart-Home Remote',
  short: 'PAT Remote',
  category: 'Embedded & IoT',
  summary:
    'A round touch-screen remote that talks to the PAT Hub inside the home, so lights, fans and curtains keep working when the internet is down. The app is for anywhere; PAT Remote is for home.',
  status: 'In progress',
  period: { start: '2026-11', end: 'present' },
  updated: '2026-12',
  role: 'The whole product, from the problem to a working device: choosing the hardware, designing the UI, writing the firmware and testing it with the internet unplugged',
  technologies: ['ESP32-S3', 'Embedded C', 'FreeRTOS', 'Round AMOLED touch', 'Battery power', 'Offline voice'],
  featured: true,
  order: 0.5,
  visual: 'iot-hub',
  cover: {
    type: 'image',
    src: img('cover'),
    alt: 'Banner for PAT Remote: the PAT logo, “Control the home from your hand, even when the internet is down”, and three real screenshots of the remote: Home, Rooms and a room’s switches',
  },
  // The front remote plays its real screens in turn
  coverScreens: {
    size: { width: 1440, height: 900 },
    screen: { x: 900, y: 360, width: 420, height: 420, shape: 'round' },
    images: ['home', 'rooms', 'room', 'room-more', 'all-off', 'settings'].map(img),
  },
  overview: [
    'Most smart switches, fans and curtains are controlled from a phone app or a voice assistant, and that one tap travels out to a server on the internet before it comes back to the hub at home. When the internet goes down, the switch is still on the wall and the hub is still in the room, but the command cannot get home.',
    'PAT Remote is my answer: a small round remote that talks straight to the PAT Hub inside the home. Internet or not, the remote reaches the hub and the hub reaches the switches.',
    'This is the project where I am growing from writing firmware for one part of a product to building the whole product: finding the problem, picking the hardware, designing what people touch, building it and testing it the way a customer would use it.',
    'It is one part of a family: the PAT Hub sits at the centre of the home and runs the switches, the PAT IoT app reaches the home from anywhere, and PAT Remote reaches it from inside, even with the internet down. The app and the remote show the same rooms and switches.',
  ],
  progress: {
    done: [
      'A handheld that finds the PAT Hub on the home network by itself.',
      'Lights, fans and curtains switched from the remote with the internet unplugged.',
      'Every tile shows the real state of its switch, and only says “On” once the switch has really turned on.',
      'Screens that follow the PAT IoT app: Home, Rooms, a room’s switches, fan speed, and an “All off” that asks first.',
      'Light and dark themes, battery saving, and software updates delivered through the hub.',
    ],
    ongoing: [
      'Scenes: “Good night” in one tap.',
      'Voice control that works without the internet: “Turn off the bedroom lights”.',
      'Raise to wake: pick it up and the screen turns on.',
      'Timers: “Fan off in 30 minutes”.',
      'Night mode: the screen dims itself after 10 pm.',
    ],
  },
  sections: [
    {
      heading: 'Same home, two ways to control it',
      body: [
        'The PAT IoT app is great when you’re away from home. At home, though, it means unlocking the phone, opening the app, finding the room and tapping, and if the internet drops, nothing works.',
        'PAT Remote is the easier way for inside the home: the same rooms and switches as the app, talking straight to the PAT Hub, so you just pick it up and tap. It doesn’t replace the app. The app is for anywhere; the remote is for when you’re home.',
      ],
    },
    {
      heading: 'From problem to product',
      body: ['I’m sharing the build as a day-by-day log on LinkedIn:'],
      bullets: [
        'The problem: a smart home that needs the internet to switch on a fan.',
        'The idea: a remote that talks to the hub at home, named PAT Remote.',
        'The hardware: a list of what a handheld remote needs, then a round AMOLED touch board that ticked every box.',
        'First boot, then the remote and the hub talking inside the home.',
        'The screens: the PAT IoT app reshaped for a round screen, with tap targets sized for a thumb.',
        'The test: internet unplugged, and everything still switched.',
        'Day 9: the app and the remote side by side, and what comes next.',
      ],
    },
  ],
  media: [
    {
      type: 'image',
      src: img('app-and-remote'),
      alt: '“Same home. Two ways to control it.” The PAT IoT app on a phone, for control from anywhere, beside PAT Remote showing its Home screen, which works inside the home with no internet needed',
      caption: 'The app wherever you are; the remote right at home',
    },
    { type: 'image', src: img('home'), alt: 'Round remote screen: “SURYA Home”, the PAT logo, the time and date, battery level and an All off button', caption: 'The whole house at a glance' },
    { type: 'image', src: img('rooms'), alt: 'Rooms list with room pictures, how many devices are on in each, and one room marked Offline', caption: 'Same rooms as in the PAT app, and it shows when one is offline' },
    { type: 'image', src: img('room'), alt: 'The Office room: 4 of 7 on, with switch tiles showing On or Off', caption: 'Tap a tile to switch it' },
    { type: 'image', src: img('room-more'), alt: 'More of the Office room: switch, socket and fan tiles', caption: 'Lights, sockets and fans in one room' },
    { type: 'image', src: img('all-off'), alt: 'Dialog asking “Turn everything off?”, saying 9 devices will turn off, with Cancel and All off', caption: '“All off” asks first' },
    { type: 'image', src: img('settings'), alt: 'Settings screen: home name, what stays on during All off, brightness and screen timeout', caption: 'Settings on the remote itself' },
  ],
  links: [
    {
      label: 'Build log on LinkedIn (Day 5)',
      href: 'https://www.linkedin.com/posts/thota-suryatej_iot-smarthome-productdesign-activity-7538248713668927488-mcwF',
      kind: 'article',
    },
  ],
  related: ['smart-home-iot-hub', 'pat-iot-app'],
  note: 'PAT Remote is a PAT IoT Solutions product being prepared for launch, so this page describes what it does and my role, not how it works inside.',
});
