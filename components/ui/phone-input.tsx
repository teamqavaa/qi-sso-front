"use client";

import PhoneInputWithCountry, {
  getCountryCallingCode,
  type Country,
  type Value,
} from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import englishNames from "react-phone-number-input/locale/en";
import "react-phone-number-input/style.css";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// Country list shows the name and its code, e.g. "Rwanda +250"
const countryLabels = Object.fromEntries(
  Object.entries(englishNames).map(([country, name]) => {
    try {
      return [country, `${name} +${getCountryCallingCode(country as Country)}`];
    } catch {
      return [country, name]; // "International" and other entries without a code
    }
  }),
);

interface PhoneInputProps {
  id?: string;
  value: Value | undefined;
  onChange: (value: Value | undefined) => void;
  invalid?: boolean;
  className?: string;
}

export function PhoneInput({ id, value, onChange, invalid = false, className }: PhoneInputProps) {
  return (
    <PhoneInputWithCountry
      id={id}
      international
      flags={flags}
      labels={countryLabels}
      value={value}
      onChange={onChange}
      inputComponent={Input}
      aria-invalid={invalid}
      autoComplete="tel"
      placeholder="Select a country or type +code"
      className={cn(
        "flex items-center gap-2 [&_.PhoneInputInput]:h-11 [&_.PhoneInputCountry]:h-11 [&_.PhoneInputCountry]:rounded-lg [&_.PhoneInputCountry]:border [&_.PhoneInputCountry]:border-input [&_.PhoneInputCountry]:px-2.5",
        className,
      )}
    />
  );
}
