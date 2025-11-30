// components/ComboBox.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

/* If you have lucide-react installed you can keep these imports.
   If not, replace the SVGs below or remove them. */
import { Check, ChevronsUpDown } from "lucide-react";

type Option = {
  value: string;
  label: string;
};

const DEFAULT_OPTIONS: Option[] = [
  { value: "Adrar", label: "Adrar" },
  { value: "Chlef", label: "Chlef" },
  { value: "Laghouat", label: "Laghouat" },
  { value: "Oum El-Bouaghi", label: "Oum El-Bouaghi" },
  { value: "Batna", label: "Batna" },
  { value: "Béjaïa", label: "Béjaïa" },
  { value: "Biskra", label: "Biskra" },
  { value: "Béchar", label: "Béchar" },
  { value: "Blida", label: "Blida" },
  { value: "Bouira", label: "Bouira" },
  { value: "Tamanrasset", label: "Tamanrasset" },
  { value: "Tébessa", label: "Tébessa" },
  { value: "Tlemcen", label: "Tlemcen" },
  { value: "Tiaret", label: "Tiaret" },
  { value: "Tizi-Ouzou", label: "Tizi-Ouzou" },
  { value: "Alger", label: "Alger" },
  { value: "Djelfa", label: "Djelfa" },
  { value: "Jijel", label: "Jijel" },
  { value: "Sétif", label: "Sétif" },
  { value: "Saïda", label: "Saïda" },
  { value: "Skikda", label: "Skikda" },
  { value: "Sidi Bel Abbès", label: "Sidi Bel Abbès" },
  { value: "Annaba", label: "Annaba" },
  { value: "Guelma", label: "Guelma" },
  { value: "Constantine", label: "Constantine" },
  { value: "Médéa", label: "Médéa" },
  { value: "Mostaganem", label: "Mostaganem" },
  { value: "M'Sila", label: "M'Sila" },
  { value: "Mascara", label: "Mascara" },
  { value: "Ouargla", label: "Ouargla" },
  { value: "Oran", label: "Oran" },
  { value: "El Bayadh", label: "El Bayadh" },
  { value: "Illizi", label: "Illizi" },
  { value: "Bordj-Bou-Arreridj", label: "Bordj-Bou-Arreridj" },
  { value: "Boumerdes", label: "Boumerdes" },
  { value: "El Taref", label: "El Taref" },
  { value: "Tindouf", label: "Tindouf" },
  { value: "Tissemsilt", label: "Tissemsilt" },
  { value: "El Oued", label: "El Oued" },
  { value: "Khenchela", label: "Khenchela" },
  { value: "Souk-Ahras", label: "Souk-Ahras" },
  { value: "Tipaza", label: "Tipaza" },
  { value: "Mila", label: "Mila" },
  { value: "Aïn Defla", label: "Aïn Defla" },
  { value: "Naâma", label: "Naâma" },
  { value: "Aïn Témouchent", label: "Aïn Témouchent" },
  { value: "Ghardaïa", label: "Ghardaïa" },
  { value: "Relizane", label: "Relizane" },
  { value: "Beni Abbès (nouvelle)", label: "Beni Abbès (nouvelle)" },
  { value: "Bordj Badji Mokhtar (nouvelle)", label: "Bordj Badji Mokhtar (nouvelle)" },
  { value: "Djanet (nouvelle)", label: "Djanet (nouvelle)" },
  { value: "El M'Ghair (nouvelle)", label: "El M'Ghair (nouvelle)" },
  { value: "El Meniaâ (nouvelle)", label: "El Meniaâ (nouvelle)" },
  { value: "In Guezzam (nouvelle)", label: "In Guezzam (nouvelle)" },
  { value: "In Salah (nouvelle)", label: "In Salah (nouvelle)" },
  { value: "Ouled Djellal (nouvelle)", label: "Ouled Djellal (nouvelle)" },
  { value: "Timimoun (nouvelle)", label: "Timimoun (nouvelle)" },
  { value: "Touggourt (nouvelle)", label: "Touggourt (nouvelle)" },
  { value: "Aflou (nouvelle)", label: "Aflou (nouvelle)" },
  { value: "Barika (nouvelle)", label: "Barika (nouvelle)" },
  { value: "Ksar Chellala (nouvelle)", label: "Ksar Chellala (nouvelle)" },
  { value: "Messaad (nouvelle)", label: "Messaad (nouvelle)" },
  { value: "Aïn Oussera (nouvelle)", label: "Aïn Oussera (nouvelle)" },
  { value: "Boussaâda (nouvelle)", label: "Boussaâda (nouvelle)" },
  { value: "El Abiodh Sidi Cheikh (nouvelle)", label: "El Abiodh Sidi Cheikh (nouvelle)" },
  { value: "El Kantara (nouvelle)", label: "El Kantara (nouvelle)" },
  { value: "Bir El Ater (nouvelle)", label: "Bir El Ater (nouvelle)" },
  { value: "Ksar El Boukhari (nouvelle)", label: "Ksar El Boukhari (nouvelle)" },
  { value: "El Aricha (nouvelle)", label: "El Aricha (nouvelle)" },
];


export default function ComboBox({
  options = DEFAULT_OPTIONS,
  onChange,
  placeholder = "Select framework...",
  className = "",
}: {
  options?: Option[];
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [value, setValue] = useState<string>("");
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
    );
  }, [options, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(-1);
    }
  }, [open]);

  useEffect(() => {
    // close when clicking outside
    function onDocClick(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    // keep activeIndex in range
    if (filtered.length === 0) {
      setActiveIndex(-1);
    } else if (activeIndex >= filtered.length) {
      setActiveIndex(filtered.length - 1);
    }
  }, [filtered, activeIndex]);

  const handleSelect = (v: string) => {
    const newValue = v === value ? "" : v;
    setValue(newValue);
    onChange?.(newValue);
    setOpen(false);
  };

  const onKeyDownInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && activeIndex >= 0 && filtered[activeIndex]) {
        handleSelect(filtered[activeIndex].value);
      } else {
        setOpen((s) => !s);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const label = value ? options.find((o) => o.value === value)?.label ?? value : placeholder;

  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      {/* Trigger button */}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          setOpen((s) => !s);
          // focus the input when opening
          setTimeout(() => inputRef.current?.focus(), 0);
        }}
        className="inline-flex items-center justify-between w-56 px-3 py-2 bg-white border rounded-md shadow-sm hover:ring-1 focus:outline-none"
      >
        <span className="truncate text-sm text-gray-700">{label}</span>
        <ChevronsUpDown
          className={`ml-2 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
          size={16}
        />
      </button>

      {/* Popover */}
      {open && (
        <div className="absolute z-50 mt-2 w-56 bg-background dark:bg-gray-600 border rounded-md shadow-lg">
          <div className="p-2">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={onKeyDownInput}
              placeholder="Search..."
              aria-label="Search"
              className="w-full px-2 py-1 text-sm border rounded focus:outline-none"
            />
          </div>

          <ul
            role="listbox"
            aria-activedescendant={activeIndex >= 0 ? `combo-item-${activeIndex}` : undefined}
            tabIndex={-1}
            ref={listRef}
            className="max-h-56 overflow-auto"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-sm text-gray-500">No framework found.</li>
            ) : (
              filtered.map((opt, idx) => {
                const active = idx === activeIndex;
                const selected = opt.value === value;
                return (
                  <li
                    id={`combo-item-${idx}`}
                    key={opt.value}
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(opt.value)}
                    className={`flex items-center justify-between px-3 py-2 cursor-pointer text-sm ${
                      active ? "bg-blue-50" : ""
                    } ${selected ? "font-medium" : "font-normal"}`}
                  >
                    <div>
                      <div className="leading-tight">{opt.label}</div>
                      <div className="text-xs text-gray-500">{opt.value}</div>
                    </div>

                    {selected ? <Check size={16} /> : null}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
