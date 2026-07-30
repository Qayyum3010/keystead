import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Building2, MapPin } from "lucide-react";
import { listProperties, type Property } from "@/lib/api/properties";
import { useToast } from "@/hooks/useToast";

type SortKey = "name" | "city";

function PropertyCardSkeleton() {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden animate-pulse">
      <div className="aspect-video bg-surface-container" />
      <div className="p-4 space-y-2">
        <div className="h-4 w-2/3 bg-surface-container rounded" />
        <div className="h-3 w-1/2 bg-surface-container rounded" />
      </div>
    </div>
  );
}

export default function PropertiesList() {
  const toast = useToast();
  const [properties, setProperties] = useState<Property[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("name");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const { properties } = await listProperties();
        if (!cancelled) setProperties(properties);
      } catch {
        if (!cancelled) toast.error("Couldn't load properties — try refreshing.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const visible = useMemo(() => {
    if (!properties) return [];
    const q = search.trim().toLowerCase();
    const filtered = q
      ? properties.filter(
          (p) => p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q),
        )
      : properties;
    return [...filtered].sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name) : a.city.localeCompare(b.city),
    );
  }, [properties, search, sort]);

  const isEmpty = !isLoading && properties && properties.length === 0;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto pb-24 md:pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-headline-md md:text-[28px] font-bold text-primary tracking-tight">
            Properties
          </h1>
          <p className="text-body-sm text-surface-on-surface-variant mt-1">
            {properties
              ? `${properties.length} ${properties.length === 1 ? "property" : "properties"}`
              : ""}
          </p>
        </div>
        <Link
          to="/properties/new"
          className="hidden md:inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-primary text-on-primary font-semibold text-[14px] hover:opacity-90 active:scale-95 transition-all shadow-sm"
        >
          <Plus size={18} />
          Add Property
        </Link>
      </div>

      {!isEmpty && (
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6">
          <div className="relative w-full md:w-[320px]">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-outline"
              size={17}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search properties…"
              className="w-full h-10 bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 text-body-sm focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-10 bg-surface-container-lowest border border-outline-variant rounded-lg px-3 text-body-sm outline-none"
          >
            <option value="name">Sort: Name</option>
            <option value="city">Sort: City</option>
          </select>
        </div>
      )}

      {isEmpty ? (
        <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-xl p-10 md:p-14 text-center flex flex-col items-center">
          <div className="w-14 h-14 rounded-full bg-brand-navy-light flex items-center justify-center mb-5">
            <Building2 className="text-primary" size={26} />
          </div>
          <h2 className="text-[20px] font-bold text-primary mb-2">No properties yet</h2>
          <p className="text-body-sm text-surface-on-surface-variant max-w-sm mb-6">
            Add your first property to start tracking units, rent, and maintenance.
          </p>
          <Link
            to="/properties/new"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-primary text-on-primary font-semibold text-[15px] hover:bg-primary-container transition-colors"
          >
            <Plus size={16} />
            Add Property
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {isLoading || !properties ? (
            <>
              <PropertyCardSkeleton />
              <PropertyCardSkeleton />
              <PropertyCardSkeleton />
            </>
          ) : (
            visible.map((property) => (
              <Link
                key={property.id}
                to={`/properties/${property.id}`}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden hover:shadow-md transition-all group"
              >
                <div className="aspect-video bg-brand-navy-light flex items-center justify-center relative overflow-hidden">
                  {property.photoUrl ? (
                    <img
                      src={property.photoUrl}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <Building2
                      className="text-primary/30 group-hover:scale-105 transition-transform duration-500"
                      size={40}
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-[15px] font-bold text-primary mb-1 truncate">
                    {property.name}
                  </h3>
                  <p className="text-[13px] text-surface-on-surface-variant flex items-center gap-1">
                    <MapPin size={13} className="shrink-0" />
                    <span className="truncate">
                      {property.city}, {property.state}
                    </span>
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      )}

      {!isEmpty && (
        <Link
          to="/properties/new"
          aria-label="Add Property"
          className="md:hidden fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg active:scale-95 transition-transform z-30"
        >
          <Plus size={24} />
        </Link>
      )}
    </div>
  );
}
