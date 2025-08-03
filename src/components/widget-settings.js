import React from "react";

export default function WidgetSettingsMenu({ widget }) {
  return (
    <div className="absolute bottom-2 left-2 z-10 bg-white text-black text-sm rounded-lg shadow-lg p-4 w-64">
      <h4 className="font-semibold mb-2">Settings: {widget.type}</h4>

      {/* Example Settings UI */}
      {widget.type === "kpi" && (
        <>
          <label className="block mb-1">Label</label>
          <input
            type="text"
            value={widget.data.label}
            className="w-full border border-gray-300 rounded px-2 py-1 mb-2"
            readOnly
          />
          <label className="block mb-1">Value</label>
          <input
            type="text"
            value={widget.data.value}
            className="w-full border border-gray-300 rounded px-2 py-1"
            readOnly
          />
        </>
      )}

      {widget.type === "note" && (
        <>
          <label className="block mb-1">Note</label>
          <textarea
            value={widget.data.text}
            className="w-full border border-gray-300 rounded px-2 py-1"
            rows={3}
            readOnly
          />
        </>
      )}

      <p className="text-xs text-gray-500 mt-3">More settings coming soon...</p>
    </div>
  );
}
