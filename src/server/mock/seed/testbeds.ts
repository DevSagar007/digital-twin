import "server-only"

import { hoursAgo } from "@/server/mock/seed/hours-ago"
import type { StoredTestbed } from "@/server/mock/types"

/** Devices and incidents refer to a testbed by its id, so change an id in all three files. */
export const testbeds: StoredTestbed[] = [
  {
    id: "tb-assembly",
    name: "Robotic Assembly Cell",
    location: "Eindhoven",
    partner: "Kestrel Robotics",
    description: "Six-axis robot cell that assembles and inspects gearbox housings.",
    status: "operational",
    assignedEngineerIds: ["eng-1"],
    updatedAt: hoursAgo(3),
  },
  {
    id: "tb-coldchain",
    name: "Cold Chain Warehouse",
    location: "Rotterdam",
    partner: "Maasvlakte Logistics",
    description: "Refrigerated storage used to test temperature control for food and medicine.",
    status: "degraded",
    assignedEngineerIds: ["eng-1"],
    updatedAt: hoursAgo(1),
  },
  {
    id: "tb-climate",
    name: "Climate Control Lab",
    location: "Delft",
    partner: "Polder Building Systems",
    description: "Office-sized climate chamber for tuning heating and ventilation models.",
    status: "operational",
    assignedEngineerIds: ["eng-1", "eng-2"],
    updatedAt: hoursAgo(20),
  },
  {
    id: "tb-pump",
    name: "Water Pump Station",
    location: "Utrecht",
    partner: "Vecht Water Technology",
    description: "Twin-pump loop that simulates municipal water pressure changes.",
    status: "operational",
    assignedEngineerIds: ["eng-2"],
    updatedAt: hoursAgo(9),
  },
  {
    id: "tb-battery",
    name: "Battery Storage Unit",
    location: "Groningen",
    partner: "Noorderlicht Energy",
    description: "Containerised battery pack for grid balancing trials.",
    status: "maintenance",
    assignedEngineerIds: ["eng-2"],
    updatedAt: hoursAgo(30),
  },
  {
    id: "tb-turbine",
    name: "Turbine Drivetrain Rig",
    location: "Den Helder",
    partner: "Wadden Wind Research",
    description: "Full-scale gearbox and generator test rig. Awaiting a new network gateway.",
    status: "offline",
    assignedEngineerIds: [],
    updatedAt: hoursAgo(72),
  },
]
