export default function Input({ label, error, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm text-gray-300 font-medium">{label}</label>
      )}
      <input
        {...props}
        className="bg-[#1c2b3a] border border-gray-600 text-white rounded-lg px-4 py-3
          focus:outline-none focus:border-[#1a7a4a] focus:ring-1 focus:ring-[#1a7a4a]
          placeholder-gray-500 transition w-full"
      />
      {error && <span className="text-red-400 text-xs">{error}</span>}
    </div>
  );
}
