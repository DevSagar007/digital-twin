import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

/** Labelled filter select. Form fields use <Field> instead. */
export function FilterSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T | "all"
  options: { value: T; label: string }[]
  onChange: (value: T | "all") => void
}) {
  return (
    <NativeSelect
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value as T | "all")}
      className="w-full bg-card sm:w-auto"
    >
      <NativeSelectOption value="all">{label}: all</NativeSelectOption>
      {options.map((option) => (
        <NativeSelectOption key={option.value} value={option.value}>
          {option.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  )
}
