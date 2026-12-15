import "server-only"

import { hoursAgo } from "@/server/mock/seed/hours-ago"
import { humidity, power, pressure, temperature, vibration } from "@/server/mock/seed/metrics"
import type { StoredDevice } from "@/server/mock/types"

/**
 * Metrics are written as name(normal value, limit). For example,
 * temperature(46, 65) moves around 46 °C and has its limit at 65 °C.
 * Only offline devices have lastSeenAt: the moment of their last reading.
 */
export const devices: StoredDevice[] = [
  // Robotic Assembly Cell
  {
    id: "dev-101",
    testbedId: "tb-assembly",
    name: "Robot arm R1",
    type: "Six-axis robot",
    status: "online",
    metrics: [temperature(46, 65), vibration(2.1, 4.5), power(3.4, 5)],
  },
  {
    id: "dev-102",
    testbedId: "tb-assembly",
    name: "Conveyor drive",
    type: "Servo motor",
    status: "online",
    metrics: [temperature(39, 60), vibration(1.4, 4)],
  },
  {
    id: "dev-103",
    testbedId: "tb-assembly",
    name: "Vision station",
    type: "Inspection camera",
    status: "online",
    metrics: [temperature(34, 50, 1)],
  },
  {
    id: "dev-104",
    testbedId: "tb-assembly",
    name: "Torque wrench T4",
    type: "Smart tool",
    status: "offline",
    lastSeenAt: hoursAgo(5),
    metrics: [temperature(27, 45, 1)],
  },

  // Cold Chain Warehouse
  {
    id: "dev-201",
    testbedId: "tb-coldchain",
    name: "Freezer unit A",
    type: "Compressor",
    status: "warning",
    metrics: [temperature(-12.5, -15, 0.8), power(7.8, 9)],
  },
  {
    id: "dev-202",
    testbedId: "tb-coldchain",
    name: "Freezer unit B",
    type: "Compressor",
    status: "online",
    metrics: [temperature(-19, -15, 0.8), power(6.2, 9)],
  },
  {
    id: "dev-203",
    testbedId: "tb-coldchain",
    name: "Dock door sensor",
    type: "Climate sensor",
    status: "online",
    metrics: [temperature(4, 8, 0.7), humidity(71, 85)],
  },

  // Climate Control Lab
  {
    id: "dev-301",
    testbedId: "tb-climate",
    name: "Air handling unit",
    type: "Ventilation",
    status: "online",
    metrics: [temperature(21, 26, 0.6), humidity(45, 60), power(2.6, 4)],
  },
  {
    id: "dev-302",
    testbedId: "tb-climate",
    name: "Heat pump",
    type: "Heating",
    status: "online",
    metrics: [temperature(43, 55), power(4.1, 6)],
  },
  {
    id: "dev-303",
    testbedId: "tb-climate",
    name: "Room sensor 3",
    type: "Climate sensor",
    status: "online",
    metrics: [temperature(21.5, 26, 0.5), humidity(47, 60)],
  },

  // Water Pump Station
  {
    id: "dev-401",
    testbedId: "tb-pump",
    name: "Pump P1",
    type: "Centrifugal pump",
    status: "online",
    metrics: [pressure(5.2, 7), temperature(51, 70), vibration(2.6, 5)],
  },
  {
    id: "dev-402",
    testbedId: "tb-pump",
    name: "Pump P2",
    type: "Centrifugal pump",
    status: "online",
    metrics: [pressure(5.1, 7), temperature(49, 70), vibration(2.4, 5)],
  },
  {
    id: "dev-403",
    testbedId: "tb-pump",
    name: "Outlet valve",
    type: "Smart valve",
    status: "online",
    metrics: [pressure(4.8, 7)],
  },

  // Battery Storage Unit
  {
    id: "dev-501",
    testbedId: "tb-battery",
    name: "Battery rack 1",
    type: "Energy storage",
    status: "online",
    metrics: [temperature(28, 40, 1), power(12, 20)],
  },
  {
    id: "dev-502",
    testbedId: "tb-battery",
    name: "Battery rack 2",
    type: "Energy storage",
    status: "offline",
    lastSeenAt: hoursAgo(28),
    metrics: [temperature(26, 40, 1)],
  },

  // Turbine Drivetrain Rig
  {
    id: "dev-601",
    testbedId: "tb-turbine",
    name: "Main gearbox",
    type: "Gearbox",
    status: "offline",
    lastSeenAt: hoursAgo(70),
    metrics: [temperature(58, 80), vibration(3.1, 6)],
  },
  {
    id: "dev-602",
    testbedId: "tb-turbine",
    name: "Generator",
    type: "Generator",
    status: "offline",
    lastSeenAt: hoursAgo(70),
    metrics: [temperature(64, 90), power(210, 300)],
  },
]
