import { defineProject } from '../schema';

export default defineProject({
  slug: 'smart-home-iot-hub',
  title: 'Smart Home Automation & IoT Hub',
  short: 'Smart Home Hub',
  category: 'Embedded & IoT',
  summary:
    'Firmware for Wi-Fi smart switches and lighting dimmers, and a production-ready Matter hub at the centre of the PAT home: it works with Alexa, Siri and Google Assistant, the PAT IoT app and PAT Remote.',
  status: 'Completed',
  period: { start: '2025', end: '2026-12' },
  updated: '2026-12',
  role: 'Embedded software engineer — firmware, RTOS architecture, device integration',
  technologies: ['ESP32', 'ESP8266', 'Nuvoton', 'RTOS', 'Matter', 'Embedded C', 'Wi-Fi', 'PWM', 'DALI'],
  order: 1,
  visual: 'iot-hub',
  overview: [
    'This is my main area of professional work: firmware for smart-home automation products, including Wi-Fi smart switches and lighting dimmers, built on ESP32, ESP8266 and Nuvoton microcontrollers.',
    'The centre of it is a hub based on the Matter protocol, the smart-home standard designed so devices can work across ecosystems such as Alexa, Siri and Google Assistant. In December 2026 the hub reached a production release, with a step-by-step process for flashing new hubs and switch panels.',
    'The hub is the centre of the PAT system: the switches and dimmers connect to it, the PAT IoT app reaches it from anywhere, and the PAT Remote handheld reaches it from inside the home, even when the internet is down.',
  ],
  progress: {
    done: [
      'Firmware for Wi-Fi-enabled smart switches.',
      'Firmware for dimming controllers supporting Phase-Cut, PWM, DALI and analog dimming.',
      'Peripheral integration over UART, I2C, SPI and GPIO.',
      'RTOS-based task management and real-time device communication.',
      'A hub on the Matter protocol that brings the switches, fans and curtains into Alexa, Siri and Google Assistant.',
      'A web portal on the hub, protected by an admin password, with light and dark modes.',
      'The hub reconnects by itself after Wi-Fi and internet outages.',
      'Control from inside the home, used by the PAT Remote handheld.',
      'A production release and flashing guide, so new hubs and switch panels can be set up without the development tools.',
    ],
  },
  sections: [
    {
      heading: 'What makes it hard',
      body: [
        'A smart switch looks simple, but its firmware has to handle user input, load control, Wi-Fi connectivity and communication with the rest of the system at the same time — without missing timing-critical events. That is why the work leans on RTOS-based architectures, careful debugging and close collaboration with hardware and product teams.',
      ],
    },
  ],
  related: ['pat-remote', 'pat-iot-app', 'lighting-control'],
  note: 'Product names, internal designs and code belong to PAT IoT Solutions, so this case study describes my role and the engineering at a high level.',
});
