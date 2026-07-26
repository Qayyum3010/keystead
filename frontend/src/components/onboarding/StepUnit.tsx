export interface UnitFormData {
  unitNumber: string;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  baseRent: string;
}

interface StepUnitProps {
  data: UnitFormData;
  onChange: (data: UnitFormData) => void;
  propertyName: string;
}

export function isStepUnitValid(data: UnitFormData): boolean {
  return Boolean(
    data.unitNumber.trim() &&
    data.bedrooms !== "" &&
    data.bathrooms !== "" &&
    data.baseRent !== "" &&
    Number(data.baseRent) > 0,
  );
}

export default function StepUnit({ data, onChange, propertyName }: StepUnitProps) {
  function set<K extends keyof UnitFormData>(key: K, value: UnitFormData[K]) {
    onChange({ ...data, [key]: value });
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      <p className="text-body-sm text-surface-on-surface-variant">
        Add the first unit at{" "}
        <span className="font-semibold text-on-surface">{propertyName}</span>. You can add
        more units later from the property page.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label
            className="text-label-md text-surface-on-surface-variant"
            htmlFor="unit-number"
          >
            Unit Number
          </label>
          <input
            id="unit-number"
            className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
            placeholder="e.g. 4B"
            value={data.unitNumber}
            onChange={(e) => set("unitNumber", e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label
            className="text-label-md text-surface-on-surface-variant"
            htmlFor="base-rent"
          >
            Base Rent (monthly)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-on-surface-variant">
              $
            </span>
            <input
              id="base-rent"
              type="number"
              min={0}
              step="0.01"
              className="w-full h-11 min-h-[44px] pl-8 pr-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
              placeholder="1500"
              value={data.baseRent}
              onChange={(e) => set("baseRent", e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-1">
          <label
            className="text-label-md text-surface-on-surface-variant"
            htmlFor="bedrooms"
          >
            Bedrooms
          </label>
          <input
            id="bedrooms"
            type="number"
            min={0}
            className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
            value={data.bedrooms}
            onChange={(e) => set("bedrooms", e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label
            className="text-label-md text-surface-on-surface-variant"
            htmlFor="bathrooms"
          >
            Bathrooms
          </label>
          <input
            id="bathrooms"
            type="number"
            min={0}
            step="0.5"
            className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
            value={data.bathrooms}
            onChange={(e) => set("bathrooms", e.target.value)}
          />
        </div>
        <div className="space-y-1 md:col-span-2">
          <label className="text-label-md text-surface-on-surface-variant" htmlFor="sqft">
            Square Feet (optional)
          </label>
          <input
            id="sqft"
            type="number"
            min={0}
            className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
            value={data.sqft}
            onChange={(e) => set("sqft", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
