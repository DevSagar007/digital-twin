"use client"

import { useState } from "react"

import { TestbedForm } from "@/components/testbeds/testbed-form"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { Testbed, User } from "@/lib/types"

type Props = {
  engineers: User[]
  /** Leave out to create a new testbed. */
  testbed?: Testbed
  trigger: React.ReactElement
  triggerLabel: string
}

export function TestbedFormDialog({ engineers, testbed, trigger, triggerLabel }: Props) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger}>{triggerLabel}</DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{testbed ? "Edit testbed" : "Add testbed"}</DialogTitle>
          <DialogDescription>Assigned engineers can view this testbed and report incidents for it.</DialogDescription>
        </DialogHeader>
        {/* Mounted only while open, so the form always starts from current data. */}
        <TestbedForm engineers={engineers} testbed={testbed} onSaved={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
