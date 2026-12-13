
export default function UiTypeToggle({uiType, onChange}) {
  return (
    <div className="
    flex flex-row
    h-7
    rounded-md
    overflow-hidden
    border border-1 border-gray-500
    font-content
    md:font-semibold
    text-xs sm:text-sm
    ">

      <button
        type="button"
        onClick={() => onChange("tailwind")}
        className={`
          px-2
          transition-colors
          ${uiType === "tailwind" 
            ? "bg-amber-600 text-gray-50 cursor-auto"
            : "bg-white text-black hover:bg-gray-200 cursor-pointer"
          }
        `}
        aria-pressed={uiType === "tailwind"}
      >
        Tailwind
      </button>

      <button
        type="button"
        onClick={() => onChange("chakra")}
        className={`
          px-2
          transition-colors
          ${uiType === "chakra" 
            ? "bg-amber-600 text-gray-50 cursor-auto"
            : "bg-white text-black hover:bg-gray-200 cursor-pointer"
          }
        `}
        aria-pressed={uiType === "chakra"}
      >
        Chakra UI
      </button>
    </div>
  )
}
