import "server-only"

import type { User } from "@/lib/types"

export const users: User[] = [
  {
    id: "eng-1",
    name: "Lotte de Vries",
    email: "lotte@example.com",
    role: "engineer",
  },
  {
    id: "eng-2",
    name: "Daan Bakker",
    email: "daan@example.com",
    role: "engineer",
  },
  {
    id: "adm-1",
    name: "Noor Visser",
    email: "noor@example.com",
    role: "administrator",
  },
]
