export default function Button({
  children,
  loading,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "px-6 py-3 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 cursor-pointer";
  const variants = {
    primary: "bg-[#1a7a4a] hover:bg-[#15623c] text-white",
    gold: "bg-[#c9a84c] hover:bg-[#b8963e] text-black",
    outline:
      "border border-[#1a7a4a] text-[#1a7a4a] hover:bg-[#1a7a4a] hover:text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
  };
  return (
    <button
      {...props}
      className={`${base} ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
    >
      {loading ? <span className="animate-pulse">Loading...</span> : children}
    </button>
  );
}
