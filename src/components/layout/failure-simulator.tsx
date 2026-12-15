"use client"

import { FlaskConical } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { useSaveFaults } from "@/hooks/use-mutations"
import { useFaults } from "@/hooks/use-queries"
import type { Faults } from "@/lib/types"
import { errorMessage } from "@/services/api-client"

/** Demo only. Breaks parts of the mock backend to show how the app reacts. */
export function FailureSimulator() {
  const { data: faults } = useFaults()
  const mutation = useSaveFaults()

  const update = (change: Partial<Faults>) => faults && mutation.mutate({ ...faults, ...change })

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" size="sm" aria-label="Simulate failures" />}>
        <FlaskConical />
        <span className="hidden sm:inline">Simulate failures</span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <PopoverHeader>
          <PopoverTitle>Simulate failures</PopoverTitle>
          <PopoverDescription>Demo tool. Affects everyone using this server.</PopoverDescription>
        </PopoverHeader>
        {faults && (
          <>
            <Field>
              <FieldLabel htmlFor="fault-telemetry">Telemetry service</FieldLabel>
              <NativeSelect
                id="fault-telemetry"
                className="w-full"
                value={faults.telemetry}
                disabled={mutation.isPending}
                onChange={(event) => update({ telemetry: event.target.value as Faults["telemetry"] })}
              >
                <NativeSelectOption value="ok">Working</NativeSelectOption>
                <NativeSelectOption value="down">Down</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel htmlFor="fault-incidents">Submitting incidents</FieldLabel>
              <NativeSelect
                id="fault-incidents"
                className="w-full"
                value={faults.incidentSubmit}
                disabled={mutation.isPending}
                onChange={(event) => update({ incidentSubmit: event.target.value as Faults["incidentSubmit"] })}
              >
                <NativeSelectOption value="ok">Working</NativeSelectOption>
                <NativeSelectOption value="down">Down, nothing is saved</NativeSelectOption>
                <NativeSelectOption value="lost-response">Saved, but the reply is lost</NativeSelectOption>
              </NativeSelect>
            </Field>
          </>
        )}
        {mutation.isError && <FieldError>{errorMessage(mutation.error)}</FieldError>}
      </PopoverContent>
    </Popover>
  )
}
