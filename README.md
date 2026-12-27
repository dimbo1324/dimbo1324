<!-- The pictures are drawn by code: node studio/draw.mjs. In the first query there is no space after the colon on purpose:
     GitHub turns every "scheme: light" on or off as a whole for people who chose a theme by hand, whatever the width. -->
<p align="center">
<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme:light)" srcset="assets/hero-day-phone.svg">
  <source media="(max-width: 640px)" srcset="assets/hero-night-phone.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-day.svg">
  <img src="assets/hero-night.svg" width="100%" alt="Dmitrii Prikhodko. Automation and IoT programmer, backend developer. Open to work, Montevideo, Uruguay. One line runs through a plant, a home and two servers and ends in a smile.">
</picture>
</p>

Hi! I program automation and the internet of things: the industrial kind, in refineries and power plants, and
the everyday kind, where ordinary things learn to talk to each other. Behind the devices there is always a
server, so I am a backend developer too.

I have spent more than five years in oil and gas, nuclear and thermal power, commissioning control systems on
running plants and writing the software around them. Now I am busy with something big.

## Now building: Celeste POS

<p align="center">
<a href="https://github.com/dimbo1324/celeste-pos">
  <picture>
    <source media="(max-width: 640px)" srcset="assets/celeste-phone.svg">
    <img src="assets/celeste.svg" width="100%" alt="Celeste POS: pay with a smile. No card, no phone, no PIN: look at the terminal, smile, and the payment goes through. See the project.">
  </picture>
</a>
</p>

A customer looks at an ordinary Android payment terminal and smiles, and that is the whole payment. The server
recognizes the face, makes sure a live person is standing there, waits for the smile and only then asks the
bank. The idea and the architecture are mine, and I build it with a small team: Go on the server, Kotlin on
the terminal, TypeScript in the console, Python for the face models. It is a working prototype with a bank
simulator, so no real money moves yet.

**[The project on GitHub](https://github.com/dimbo1324/celeste-pos)** ·
**[Website](https://celeste-pos.pages.dev)** ·
**[Pay with your own smile](https://celeste-pos.pages.dev/pay/)** ·
**[Watch the film](https://www.youtube.com/watch?v=rZYQWTLAwzA)**

## What I do

<p align="center">
  <picture><source media="(prefers-color-scheme: light)" srcset="assets/do/automation-day.svg"><img src="assets/do/automation-night.svg" width="272" alt="Industrial automation: PLC, DCS and safety systems; IEC 61131-3 in ST and FBD; SCADA and operator screens; SAT, FAT, loop and I/O checks"></picture>
  <picture><source media="(prefers-color-scheme: light)" srcset="assets/do/things-day.svg"><img src="assets/do/things-night.svg" width="272" alt="Internet of things: at a plant and at home; sensors and microcontrollers; MQTT, OPC UA, Modbus; digital twins, dashboards"></picture>
  <picture><source media="(prefers-color-scheme: light)" srcset="assets/do/backend-day.svg"><img src="assets/do/backend-night.svg" width="272" alt="Backend: Go, Python and C++; gRPC, WebSocket, NATS; PostgreSQL, MongoDB, Docker; unit and automated tests, CI"></picture>
</p>

## What came of it

<img src="assets/results/signals.svg" height="26" align="absmiddle" alt="2,500+ signals"> verified in the field during SAT and FAT on refinery units (diesel hydrotreating, atmospheric-vacuum
distillation), with the safety systems checked while the plant was running.

<img src="assets/results/faster.svg" height="26" align="absmiddle" alt="25% faster"> delivery of new pipeline automation projects: three weeks instead of four, thanks to a library of ready IEC
61131-3 modules.

<img src="assets/results/yield.svg" height="26" align="absmiddle" alt="+12% yield"> on an electroplating line after automation, which also took an operator out of a toxic environment.

<img src="assets/results/twin.svg" height="26" align="absmiddle" alt="Digital twin"> of a steam power unit, [CogniBoiler](https://github.com/dimbo1324/CogniBoiler): a process model on
differential equations, a virtual PLC with four cascaded PID loops, MQTT, gRPC and OPC UA.

<img src="assets/results/language.svg" height="26" align="absmiddle" alt="No-code logic"> in an in-house language based on FBD: engineers set it up without writing code.

<img src="assets/results/tests.svg" height="26" align="absmiddle" alt="C++ tests"> for the backend of a video analytics platform, unit and automated, with Jenkins and WebSocket services on
Linux.

<img src="assets/results/cfd.svg" height="26" align="absmiddle" alt="CFD"> of the steam generators of VVER reactors in ANSYS CFX, compared with PIV and LDV measurements.

## Code to read

- **[CogniBoiler](https://github.com/dimbo1324/CogniBoiler)**, a digital twin of a 300 MW steam unit. A feedwater
  pump fails, the interlock trips the unit, and the operator brings it back. Python, React, MQTT, OPC UA.
- **[Virtual PLC](https://github.com/dimbo1324/virtual-plc-pid-mqtt-r)**, a small PLC simulator with PID
  controllers, MQTT telemetry and a live dashboard. Go.
- **[SMR twin](https://github.com/dimbo1324/smr-digital-twin-platform-r)**, a control room over a simulated
  small modular reactor: commands, alarms, trends, reports. Go, React, TimescaleDB.
- **[The website of Celeste POS](https://github.com/dimbo1324/celeste-pos/tree/main/website)**, nine languages
  and a terminal for your own camera. TypeScript, Astro.

## Tools

**Industrial automation**<br>
<img src="assets/stack/plc-dcs-sis.svg" height="28" alt="PLC / DCS / SIS">
<img src="assets/stack/iec-61131-3.svg" height="28" alt="IEC 61131-3">
<img src="assets/stack/scada.svg" height="28" alt="SCADA">
<img src="assets/stack/sat-fat.svg" height="28" alt="SAT / FAT">
<img src="assets/stack/siemens.svg" height="28" alt="Siemens">
<img src="assets/stack/schneider-electric.svg" height="28" alt="Schneider Electric">
<img src="assets/stack/b-r.svg" height="28" alt="B&amp;R">

**Internet of things**<br>
<img src="assets/stack/mqtt.svg" height="28" alt="MQTT">
<img src="assets/stack/opc-ua.svg" height="28" alt="OPC UA">
<img src="assets/stack/modbus.svg" height="28" alt="Modbus">
<img src="assets/stack/iec-61850.svg" height="28" alt="IEC 61850">
<img src="assets/stack/influxdb.svg" height="28" alt="InfluxDB">
<img src="assets/stack/grafana.svg" height="28" alt="Grafana">
<img src="assets/stack/microcontrollers.svg" height="28" alt="Microcontrollers">

**Backend**<br>
<img src="assets/stack/go.svg" height="28" alt="Go">
<img src="assets/stack/python.svg" height="28" alt="Python">
<img src="assets/stack/cpp.svg" height="28" alt="C++">
<img src="assets/stack/grpc.svg" height="28" alt="gRPC">
<img src="assets/stack/websocket.svg" height="28" alt="WebSocket">
<img src="assets/stack/nats.svg" height="28" alt="NATS">
<img src="assets/stack/postgresql.svg" height="28" alt="PostgreSQL">
<img src="assets/stack/mongodb.svg" height="28" alt="MongoDB">
<img src="assets/stack/docker.svg" height="28" alt="Docker">
<img src="assets/stack/linux.svg" height="28" alt="Linux">
<img src="assets/stack/jenkins.svg" height="28" alt="Jenkins">
<img src="assets/stack/git.svg" height="28" alt="Git">

**Terminal and web**<br>
<img src="assets/stack/kotlin.svg" height="28" alt="Kotlin">
<img src="assets/stack/typescript.svg" height="28" alt="TypeScript">
<img src="assets/stack/react.svg" height="28" alt="React">
<img src="assets/stack/next-js.svg" height="28" alt="Next.js">

**Engineering**<br>
<img src="assets/stack/matlab.svg" height="28" alt="MATLAB">
<img src="assets/stack/ansys-cfx.svg" height="28" alt="ANSYS CFX">
<img src="assets/stack/opencv.svg" height="28" alt="OpenCV">

**AI assistants**<br>
<img src="assets/stack/claude-code.svg" height="28" alt="Claude Code">
<img src="assets/stack/openai-codex.svg" height="28" alt="OpenAI Codex">

I use AI assistants to build faster, and I check and test every result.

## Say hello

<table>
  <tr><td><b>Based in</b></td><td>Montevideo, Uruguay (UTC−3)</td></tr>
  <tr><td><b>Open to</b></td><td>On-site, hybrid and remote roles</td></tr>
  <tr><td><b>Languages</b></td><td>Russian (native), English (professional), Spanish (learning)</td></tr>
  <tr><td><b>Education</b></td><td>MSc in thermal power engineering, with honors; C++ developer diploma, 2025</td></tr>
  <tr><td><b>Email</b></td><td><a href="mailto:dmitriiprikhodko9@gmail.com">dmitriiprikhodko9@gmail.com</a>, <a href="mailto:dimaprihodko180@gmail.com">dimaprihodko180@gmail.com</a></td></tr>
</table>

<p align="center">
  <a href="mailto:dmitriiprikhodko9@gmail.com"><img src="assets/contact/email.svg" height="40" alt="Email"></a>
  <a href="https://www.linkedin.com/in/dimbo1324/"><img src="assets/contact/linkedin.svg" height="40" alt="LinkedIn"></a>
  <a href="https://t.me/dimbo1324"><img src="assets/contact/telegram.svg" height="40" alt="Telegram"></a>
  <a href="https://www.youtube.com/@celeste-pos"><img src="assets/contact/youtube.svg" height="40" alt="YouTube"></a>
  <a href="https://celeste-pos.pages.dev"><img src="assets/contact/website.svg" height="40" alt="Website"></a>
  <a href="https://leetcode.com/u/dimaprihodko180/"><img src="assets/contact/leetcode.svg" height="40" alt="LeetCode"></a>
</p>

<p align="center">
  <img src="assets/line.svg" width="100%" alt="">
</p>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=dimbo1324&style=flat-square&color=2E8BFF&label=Profile+views" alt="Profile views">
</p>
