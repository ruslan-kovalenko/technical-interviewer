import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react';
import type { ListboxOption as ListboxOptionType } from '../types/assessment';

type FormListboxProps<T extends string> = {
  label: string;
  value: T | '';
  onChange: (value: T) => void;
  options: readonly ListboxOptionType<T>[];
  error?: string;
  placeholder: string;
};

export function FormListbox<T extends string>({
  label,
  value,
  onChange,
  options,
  error,
  placeholder,
}: FormListboxProps<T>) {
  const selected = options.find((option) => option.value === value);
  const listboxValue = value === '' ? undefined : value;

  return (
    <div className="space-y-1">
      <label className="block text-left text-sm font-medium text-slate-200">{label}</label>
      <Listbox value={listboxValue} onChange={onChange}>
        <div className="relative">
          <ListboxButton
            className={`relative w-full cursor-pointer rounded-lg border bg-white px-4 py-3 pr-10 text-left text-gray-700 shadow-sm transition outline-none focus:outline-none focus-visible:outline-none data-focus:outline-none data-open:outline-none ring-0 focus:ring-0 focus-visible:ring-0 data-focus:ring-0 ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <span className={selected ? 'text-gray-900' : 'text-gray-400'}>
              {selected?.label ?? placeholder}
            </span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-2xl text-gray-400">
              ▾
            </span>
          </ListboxButton>

          <ListboxOptions className="absolute left-0 z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-gray-200 bg-white py-1 text-left shadow-lg outline-none focus:outline-none focus-visible:outline-none ring-0">
            {options.map((option) => (
              <ListboxOption
                key={option.value}
                value={option.value}
                className="group relative cursor-pointer px-4 py-2 text-left text-gray-700 outline-none focus:outline-none focus-visible:outline-none data-focus:outline-none data-focus:bg-blue-50 data-focus:text-blue-700 data-selected:font-medium ring-0 focus:ring-0"
              >
                {option.label}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </div>
      </Listbox>

      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
