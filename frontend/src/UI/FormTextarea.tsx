type FormTextareaProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
};

export function FormTextarea({
  label,
  value,
  onChange,
  error,
  placeholder = '',
  rows = 5,
  disabled = false,
}: FormTextareaProps) {
  return (
    <div className="space-y-1">
      <label className="block text-left text-sm font-medium text-slate-200">{label}</label>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        className={`w-full resize-y rounded-lg border bg-white px-4 py-3 text-left text-gray-700 shadow-sm transition outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 disabled:cursor-not-allowed disabled:opacity-60 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
