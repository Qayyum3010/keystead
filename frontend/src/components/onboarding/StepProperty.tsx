import { Camera } from "lucide-react";

export interface PropertyFormData {
  name: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
}

interface StepPropertyProps {
  data: PropertyFormData;
  onChange: (data: PropertyFormData) => void;
}

const US_STATES = [
  "AL",
  "AK",
  "AZ",
  "CA",
  "CO",
  "CT",
  "FL",
  "GA",
  "IL",
  "NY",
  "TX",
  "WA",
];

export function isStepPropertyValid(data: PropertyFormData): boolean {
  return Boolean(
    data.name.trim() &&
    data.addressLine1.trim() &&
    data.city.trim() &&
    data.state.trim() &&
    data.postalCode.trim(),
  );
}

export default function StepProperty({ data, onChange }: StepPropertyProps) {
  function set<K extends keyof PropertyFormData>(key: K, value: PropertyFormData[K]) {
    onChange({ ...data, [key]: value });
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-8 space-y-4">
          <div className="space-y-1">
            <label
              className="text-label-md text-surface-on-surface-variant"
              htmlFor="property-name"
            >
              Property Name
            </label>
            <input
              id="property-name"
              className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
              placeholder="e.g. Sunset Heights Apartments"
              value={data.name}
              onChange={(e) => set("name", e.target.value)}
            />
          </div>
        </div>
        <div className="hidden md:block md:col-span-4">
          <div className="w-full h-full min-h-[120px] rounded-lg border border-outline-variant bg-primary/5 flex flex-col items-center justify-center text-center p-4">
            <Camera className="text-primary mb-2" size={32} />
            <span className="text-label-sm text-primary">
              Photo upload — coming later
            </span>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-outline-variant">
        <h2 className="text-label-md text-primary uppercase tracking-wider mb-4">
          Property Address
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2 space-y-1">
            <label
              className="text-label-md text-surface-on-surface-variant"
              htmlFor="address-1"
            >
              Address Line 1
            </label>
            <input
              id="address-1"
              className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
              placeholder="Street address"
              value={data.addressLine1}
              onChange={(e) => set("addressLine1", e.target.value)}
            />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label
              className="text-label-md text-surface-on-surface-variant"
              htmlFor="address-2"
            >
              Address Line 2 (Optional)
            </label>
            <input
              id="address-2"
              className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
              placeholder="Apartment, suite, unit"
              value={data.addressLine2}
              onChange={(e) => set("addressLine2", e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label
              className="text-label-md text-surface-on-surface-variant"
              htmlFor="city"
            >
              City
            </label>
            <input
              id="city"
              className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
              value={data.city}
              onChange={(e) => set("city", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label
                className="text-label-md text-surface-on-surface-variant"
                htmlFor="state"
              >
                State
              </label>
              <select
                id="state"
                className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md bg-white"
                value={data.state}
                onChange={(e) => set("state", e.target.value)}
              >
                <option value="">State</option>
                {US_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label
                className="text-label-md text-surface-on-surface-variant"
                htmlFor="zip"
              >
                Zip Code
              </label>
              <input
                id="zip"
                className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
                placeholder="00000"
                value={data.postalCode}
                onChange={(e) => set("postalCode", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
