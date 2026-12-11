import { useState } from "react";
import { Chip } from "@acko/chip";
import type { ChipSize } from "@acko/chip";
import { Airplane, Bike, Car, Family } from "@acko/icons";

/* Live pieces for the Chip page. This file exports components only. */

export function ChipPlay({ size, label, icon, startSelected, disabled }: { size: ChipSize; label: string; icon: boolean; startSelected: boolean; disabled: boolean }) {
  const [selected, setSelected] = useState(startSelected);
  return <Chip size={size} icon={icon ? <Car /> : undefined} label={label} selected={selected} onSelect={() => setSelected(!selected)} disabled={disabled} />;
}

export function PolicyTerm() {
  const [years, setYears] = useState(1);
  return (
    <>
      <Chip label="1 year" selected={years === 1} onSelect={() => setYears(1)} />
      <Chip label="2 years" selected={years === 2} onSelect={() => setYears(2)} />
      <Chip label="3 years" selected={years === 3} onSelect={() => setYears(3)} />
    </>
  );
}

const FILTERS = ["Cashless", "Open now", "Pickup and drop"];

export function GarageFilters() {
  const [filters, setFilters] = useState<string[]>(["Cashless"]);
  const toggle = (name: string) => setFilters((now) => (now.includes(name) ? now.filter((f) => f !== name) : [...now, name]));
  return (
    <>
      {FILTERS.map((name) => (
        <Chip key={name} label={name} selected={filters.includes(name)} onSelect={() => toggle(name)} />
      ))}
    </>
  );
}

export function ProductPicker() {
  const [product, setProduct] = useState("car");
  return (
    <>
      <Chip size="md" icon={<Car />} label="Car" selected={product === "car"} onSelect={() => setProduct("car")} />
      <Chip size="md" icon={<Bike />} label="Bike" selected={product === "bike"} onSelect={() => setProduct("bike")} />
      <Chip size="md" icon={<Family />} label="Health" selected={product === "health"} onSelect={() => setProduct("health")} />
      <Chip size="md" icon={<Airplane />} label="Travel" selected={product === "travel"} onSelect={() => setProduct("travel")} />
    </>
  );
}
