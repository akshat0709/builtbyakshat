import type { CaseStudy } from "./types";

export const rescueRobot: CaseStudy = {
  overview: {
    intro: [
      "A small wheeled robot built around a Raspberry Pi. It streams video to a browser, reports temperature, humidity, distance and flame, highlights people in view, and has a servo arm with a gripper.",
      "It can be driven by hand or left to roam. In automatic mode it drives forward, stops when something is within 20 cm, looks both ways and turns towards the open side.",
    ],
    why: "The aim was to combine sensing, vision and control in one machine that anyone on the same network can operate without installing an app.",
    users: "A single operator with a phone or laptop on the same network.",
    approach: [
      "One Python program runs everything: a Flask web server, background threads for the sensors, and a video generator that also runs person detection.",
    ],
    contribution: {
      summary: "I built the robot and wrote its software.",
      items: ["Wiring of motors, sensors, servos and camera", "Motor, servo and sensor control", "Automatic obstacle avoidance", "Video stream with person detection", "Browser control panel"],
    },
  },
  stack: [
    { area: "Hardware", items: [
      { name: "Raspberry Pi and Pi Camera", why: "Enough computing power for video, vision and a web server on one board." },
      { name: "L298N motor driver, two DC motors", why: "Drives and turns the robot by running the sides in opposite directions." },
      { name: "HC-SR04, DHT11, flame sensor", why: "Distance, temperature and humidity, and fire." },
      { name: "Four servos", why: "Camera pan, arm base, arm link and gripper." },
    ] },
    { area: "Software", items: [
      { name: "Python and Flask", why: "Hardware libraries, vision and the web interface in one language." },
      { name: "OpenCV", why: "Its built-in person detector needs no training and no GPU." },
      { name: "gpiozero, with an RPi.GPIO fallback", why: "Steadier distance timing when available." },
    ] },
  ],
  architecture: {
    title: "Robot architecture",
    caption: "Threads share a small set of state variables. The browser reads them through a status endpoint.",
    width: 1000,
    height: 470,
    boundaries: [{ label: "Raspberry Pi: one Python process", x: 270, y: 20, w: 430, h: 430 }],
    nodes: [
      { id: "browser", label: "Browser panel", short: "Browser", sub: "Buttons, WASD, video", x: 20, y: 185, w: 190, h: 90, detail: "Buttons call simple HTTP routes such as /forward. Releasing a key sends /stop." },
      { id: "flask", label: "Flask server", short: "Flask", sub: "Control, status, video", key: true, x: 320, y: 185, w: 180, h: 90, detail: "Serves the panel, the drive and servo routes, JSON telemetry and the MJPEG stream on port 5050." },
      { id: "vision", label: "Vision", sub: "HOG person detector", x: 320, y: 60, w: 180, h: 76, detail: "Frames are reduced to 400 by 300 before detection, then drawn on and sent as JPEG." },
      { id: "loop", label: "Sensor loop", sub: "Distance, flame, auto mode", x: 320, y: 335, w: 180, h: 80, detail: "Runs about ten times a second. It also makes the automatic driving decisions." },
      { id: "dht", label: "DHT11 thread", sub: "Every 2 seconds", x: 545, y: 335, w: 135, h: 80, detail: "Kept separate because this sensor needs very precise timing." },
      { id: "cam", label: "Pi Camera", short: "Camera", x: 780, y: 60, w: 190, h: 76, detail: "Captures at 640 by 480." },
      { id: "act", label: "Motors and servos", short: "Motors", sub: "L298N, 4 servos", x: 780, y: 185, w: 190, h: 90, detail: "Servo signal is switched off after each move, which stops the servos shaking." },
      { id: "sens", label: "Sensors", sub: "Ultrasonic, flame", x: 780, y: 335, w: 190, h: 80, detail: "The ultrasonic sensor sits on the camera servo, so it can look left and right." },
    ],
    edges: [
      { from: "browser", to: "flask", out: "r", in: "l", label: "HTTP" },
      { from: "vision", to: "flask", out: "b", in: "t" },
      { from: "cam", to: "vision", out: "l", in: "r" },
      { from: "flask", to: "act", out: "r", in: "l" },
      { from: "loop", to: "flask", out: "t", in: "b" },
      { from: "sens", to: "loop", out: "b", in: "b" },
    ],
  },
  implementation: [
    {
      title: "Automatic mode",
      body: ["When something is closer than 20 cm the robot stops, turns the camera servo to 30 degrees and measures, turns to 150 degrees and measures again, then recentres. It turns for 0.7 seconds towards the larger reading. If both are equal it picks a side at random, which keeps it from repeating the same turn in a corner."],
    },
    {
      title: "Measuring distance",
      body: ["The program uses gpiozero when it is installed. Without it, it times the echo itself, takes five readings and keeps the median, so one bad echo does not cause a false stop. Readings outside 2 to 400 cm are ignored."],
    },
    {
      title: "Motor control",
      body: ["Four GPIO pins set the direction of two motors through the driver. Turning runs them in opposite directions. Speed is fixed: the pins are either on or off."],
    },
    {
      title: "Communication",
      body: ["Control is plain HTTP on the local network, and video is a stream of JPEG images. Any browser works, with nothing to install."],
      table: {
        head: ["Route", "Purpose"],
        rows: [
          ["`/forward`, `/back`, `/left`, `/right`, `/stop`", "Drive. Moving by hand switches automatic mode off"],
          ["`/auto`, `/stop_auto`", "Automatic mode"],
          ["`/servo/<id>/<angle>`", "Move one servo; angle is limited to 0 to 180"],
          ["`/status`", "Current readings as JSON"],
          ["`/video`", "Camera stream"],
        ],
      },
    },
  ],
  decisions: [
    {
      title: "A separate thread for one slow sensor",
      problem: "The DHT11 signals in microseconds. Other sensor work in the same loop can disturb that timing.",
      solution: "It now has its own thread and is read every two seconds.",
      tradeoff: "More shared state between threads, which is only safe here because the values are simple.",
    },
    {
      title: "Classic detection instead of a neural network",
      problem: "The Pi has to stream, detect and drive at the same time.",
      solution: "OpenCV's HOG detector on small frames.",
      tradeoff: "It works best on people standing upright. A person lying down, which matters most in a rescue, is likely to be missed.",
    },
  ],
  shots: [],
  shipped: ["Manual and automatic driving", "Live video with person detection", "Temperature, humidity, distance and flame readings", "Four-servo arm", "Browser control panel"],
  planned: ["Stop the motors if the operator's connection drops", "Require a password for the control panel", "Detect people in any position", "Wheel encoders, so the robot can estimate where it is"],
  limitations: [
    "It avoids obstacles but does not build a map or plan a route.",
    "Anyone on the same network can open the control panel.",
    "Detection runs only while someone is watching the video.",
    "It was a bench prototype and has not been tested in a disaster setting.",
  ],
};

export const animalDetection: CaseStudy = {
  overview: {
    intro: [
      "An Arduino model of a safety system for trains. An ultrasonic sensor measures the distance to anything on the track, and a motion sensor watches for movement. The driver gets a message, a light and a sound, and a servo acts out the brake.",
      "Despite the repository name, it does not recognise animals. It reacts to any object or movement.",
    ],
    why: "It shows that a simple, cheap circuit can turn distance into a clear escalating warning.",
    users: "A classroom demonstration. It is not railway equipment.",
    approach: ["The program loops about five times a second. It measures distance, picks one of three zones and sets every output for that zone."],
    contribution: { summary: "I built the circuit and wrote the firmware.", items: ["Sensor, display, buzzer, light and servo wiring", "Arduino firmware", "Zone thresholds and brake behaviour"] },
  },
  stack: [
    { area: "Hardware", items: [
      { name: "Arduino Uno", why: "Enough inputs and outputs for a single control loop." },
      { name: "HC-SR04 ultrasonic sensor", why: "Measures distance up to a few metres." },
      { name: "PIR motion sensor", why: "Notices movement the distance sensor may miss." },
      { name: "LCD, LEDs, buzzer, servo", why: "Message, light, sound and a stand-in for the brake." },
    ] },
    { area: "Firmware", items: [{ name: "Arduino C++", why: "Direct control of each pin." }] },
  ],
  architecture: {
    title: "Sense, decide, warn",
    caption: "Every output depends only on the latest reading.",
    width: 1000,
    height: 330,
    boundaries: [{ label: "Arduino Uno", x: 330, y: 20, w: 320, h: 290 }],
    nodes: [
      { id: "us", label: "Ultrasonic", sub: "Distance in cm", x: 30, y: 60, w: 200, h: 80, detail: "Sends a pulse and times the echo, waiting at most 30 milliseconds." },
      { id: "pir", label: "Motion sensor", short: "Motion", sub: "Movement yes or no", x: 30, y: 190, w: 200, h: 80, detail: "A detected movement triggers the full warning whatever the distance." },
      { id: "logic", label: "Zone logic", short: "Zones", sub: "Clear, warning, danger", key: true, x: 390, y: 110, w: 200, h: 110, detail: "Over 100 cm is clear, 50 to 100 cm is a warning, and 50 cm or less is danger." },
      { id: "warn", label: "Driver warning", short: "Warning", sub: "LCD, LEDs, buzzer", x: 750, y: 60, w: 210, h: 80, detail: "Green, yellow or red light, a tone, and the distance on the display." },
      { id: "brake", label: "Simulated brake", short: "Brake", sub: "Servo at 0, 45 or 90", x: 750, y: 190, w: 210, h: 80, detail: "The servo angle stands in for no, partial and full braking." },
    ],
    edges: [
      { from: "us", to: "logic", out: "r", in: "l-25" },
      { from: "pir", to: "logic", out: "r", in: "l+25" },
      { from: "logic", to: "warn", out: "r-25", in: "l" },
      { from: "logic", to: "brake", out: "r+25", in: "l" },
    ],
  },
  implementation: [
    {
      title: "The three zones",
      body: ["Each zone sets all outputs together, so the light, sound, message and brake never disagree."],
      table: {
        head: ["Distance", "State", "Brake"],
        rows: [["Over 100 cm", "Clear, green light", "Released"], ["50 to 100 cm", "Warning, yellow light, beep", "45 degrees"], ["50 cm or less", "Danger, red light, alarm", "90 degrees"]],
      },
    },
    { title: "Converting an echo to distance", body: ["Sound travels 0.0343 cm per microsecond, there and back, so distance is the echo time multiplied by 0.0343 and halved."] },
  ],
  decisions: [
    {
      title: "No echo is treated as no obstacle",
      problem: "The sensor sometimes hears nothing, either because the track is empty or because a soft or angled surface absorbed the pulse.",
      solution: "The program waits 30 milliseconds, then returns 999 cm so the loop keeps running.",
      tradeoff: "A disconnected sensor also reads as clear. In real safety equipment that must be a fault, not a green light.",
    },
  ],
  shots: [],
  shipped: ["Distance zones with light, sound and display", "Motion override", "Simulated brake"],
  planned: ["Treat a missing echo as a fault after several tries", "Add a camera to identify what the object is", "Send the location of a detection to an operator"],
  limitations: ["Detects objects within a few metres. A real train needs far more warning.", "Cannot tell an animal from any other object.", "Pauses while an alarm sounds, so readings are less frequent when it matters most."],
};
