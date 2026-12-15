import { defineProject } from '../schema';

// Facts from the PAT Remote firmware repo (first commit 2026-12-01, version 2.0.6; screenshots from 2026-11-30)
// and the 7-day LinkedIn build log (8–14 Dec 2026). This is a product that is being launched, so the page says
// WHAT problem it solves and never HOW: no protocols, API, pairing or security details.
// The pictures are real screenshots captured from the remote over USB on 15 Dec 2026.
const img = (name: string) => `/media/projects/pat-remote/${name}.webp`;
export default defineProject({
  slug: 'pat-remote',
  title: 'PAT Remote — Handheld Smart-Home Remote',
  short: 'PAT Remote',
  category: 'Embedded & IoT',
  summary:
    'A round, touch-screen handheld remote for PAT smart switches that talks to the PAT Hub inside the home, so lights, fans and curtains keep working when the internet is down.',
  status: 'In progress',
  period: { start: '2026-11', end: 'present' },
  updated: '2026-12',
  role: 'The whole product, from the problem to a working device: choosing the hardware, designing the UI, writing the firmware and testing it with the internet unplugged',
  technologies: ['ESP32-S3', 'Embedded C', 'FreeRTOS', 'Round AMOLED touch', 'Battery power', 'Offline voice'],
  order: 1.2,
  visual: 'iot-hub',
  cover: {
    type: 'image',
    src: img('cover'),
    alt: 'Banner for PAT Remote: the PAT logo, “Control the home from your hand, even when the internet is down”, and three real screenshots of the remote: Home, Rooms and a room’s switches',
  },
  overview: [
    'Most smart switches, fans and curtains are controlled from a phone app or a voice assistant, and that one tap travels out to a server on the internet before it comes back to the hub at home. When the internet goes down, the switch is still on the wall and the hub is still in the room, but the command cannot get home.',
    'PAT Remote is my answer: a small round remote that talks straight to the PAT Hub inside the home. Internet or not, the remote reaches the hub and the hub reaches the switches.',
    'This is the project where I am growing from writing firmware for one part of a product to building the whole product: finding the problem, picking the hardware, designing what people touch, building it and testing it the way a customer would use it.',
  ],
  progress: {
    done: [
      'A handheld that finds the PAT Hub on the home network by itself.',
      'Lights, fans and curtains switched from the remote with the internet unplugged.',
      'Every tile shows the real state of its switch, and only says “On” once the switch has really turned on.',
      'Screens that follow the PAT IoT app: Home, Rooms, a room’s switches, fan speed, and an “All off” that asks first.',
      'Light and dark themes, battery saving, and software updates delivered through the hub.',
    ],
    ongoing: ['Voice control that works without the internet.', 'Scenes from the remote.'],
  },
  sections: [
    {
      heading: 'From problem to product',
      body: ['I’m sharing the build as a 7-day log on LinkedIn, one step a day:'],
      bullets: [
        'The problem: a smart home that needs the internet to switch on a fan.',
        'The idea: a remote that talks to the hub at home, named PAT Remote.',
        'The hardware: a list of what a handheld remote needs, then a round AMOLED touch board that ticked every box.',
        'First boot, then the remote and the hub talking inside the home.',
        'The screens: the PAT IoT app reshaped for a round screen, with tap targets sized for a thumb.',
        'The test: internet unplugged, and everything still switched.',
        'Next: voice control.',
      ],
    },
  ],
  media: [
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
