// src/components/InputField.jsx
export default function InputField({ label, ...props }) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-muted">{label}</span>
      <input
        className="bg-white border border-gray-200 rounded-md px-3 py-2 text-sm
                   focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand
                   placeholder:text-muted"
        {...props}
      />
    </label>
  );
}
