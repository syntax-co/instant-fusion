


"use client";

import React, { useState } from "react";
import Sidebar from "@/components/SideBar";
import Button from "@/components/Button";
import { Rnd } from "react-rnd";
import { X, Settings } from "lucide-react";
import WidgetSettingsMenu from "./widget-settings";

const availableWidgets = [
  {
    id: "kpi",
    name: "KPI Card",
    component: ({ data }) => (
      <div className="bg-indigo-600 text-white p-4 rounded-lg shadow w-full h-full">
        <p className="text-sm">{data.label}</p>
        <p className="text-xl font-bold">{data.value}</p>
      </div>
    ),
    defaultData: { label: "Revenue", value: "$25,000" },
  },
  {
    id: "note",
    name: "Note Block",
    component: ({ data }) => (
      <div className="bg-yellow-200 text-black p-4 rounded-lg shadow w-full h-full">
        <p>{data.text}</p>
      </div>
    ),
    defaultData: { text: "Don’t forget to review Q3 budgets." },
  },
];

export default function ModularDashboard() {
  const [widgets, setWidgets] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [gridSnap, setGridSnap] = useState(true);
  const [focusedWidgetId, setFocusedWidgetId] = useState(null);
  const [settingsOpenId, setSettingsOpenId] = useState(null);

  const addWidget = (widget) => {
    setWidgets((prev) => [
      ...prev,
      {
        id: Date.now(),
        type: widget.id,
        x: 20,
        y: 20,
        width: 300,
        height: 150,
        data: widget.defaultData,
      },
    ]);
  };

  const removeWidget = (id) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id));
    if (focusedWidgetId === id) setFocusedWidgetId(null);
    if (settingsOpenId === id) setSettingsOpenId(null);
  };

  const gridSize = 20;

  const snapToGrid = (val) => Math.round(val / gridSize) * gridSize;

  const handleSnapToGrid = () => {
    if (!gridSnap) {
      setWidgets((prev) =>
        prev.map((w) => ({
          ...w,
          x: snapToGrid(w.x),
          y: snapToGrid(w.y),
        }))
      );
    }
    setGridSnap((prev) => !prev);
  };

  return (
    <div
      className="w-full min-h-screen flex bg-gray-900 text-white"
      onClick={(e) => {
        if (e.target.id === "canvas") {
          setFocusedWidgetId(null);
          setSettingsOpenId(null);
        }
      }}
    >
      <Sidebar />

      <main className="flex-1 relative p-4 overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold">Custom Dashboard</h1>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={handleSnapToGrid}>
              {gridSnap ? "Free Flow" : "Snap to Grid"}
            </Button>
            <Button
              variant="solid"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? "Close Components" : "Add Component"}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <div className="absolute top-20 right-4 bg-gray-800 p-4 rounded shadow z-50">
            <h3 className="text-lg font-bold mb-2">Available Components</h3>
            <div className="space-y-2">
              {availableWidgets.map((w) => (
                <Button
                  key={w.id}
                  onClick={() => addWidget(w)}
                  className="w-full"
                >
                  {w.name}
                </Button>
              ))}
            </div>
          </div>
        )}

        <div
          id="canvas"
          className="relative w-full h-[80vh] bg-gray-800 rounded-lg"
        >
          {widgets.map((widget) => {
            const Component =
              availableWidgets.find((w) => w.id === widget.type)?.component ||
              (() => <div>Unknown</div>);

            return (
              <Rnd
                key={widget.id}
                default={{
                  x: widget.x,
                  y: widget.y,
                  width: widget.width,
                  height: widget.height,
                }}
                bounds="parent"
                minWidth={200}
                minHeight={100}
                grid={gridSnap ? [gridSize, gridSize] : undefined}
                onClick={() => setFocusedWidgetId(widget.id)}
                onDragStop={(e, d) => {
                  setWidgets((prev) =>
                    prev.map((w) =>
                      w.id === widget.id
                        ? {
                            ...w,
                            x: gridSnap ? snapToGrid(d.x) : d.x,
                            y: gridSnap ? snapToGrid(d.y) : d.y,
                          }
                        : w
                    )
                  );
                }}
                onResizeStop={(e, direction, ref, delta, position) => {
                  setWidgets((prev) =>
                    prev.map((w) =>
                      w.id === widget.id
                        ? {
                            ...w,
                            width: ref.offsetWidth,
                            height: ref.offsetHeight,
                            x: gridSnap ? snapToGrid(position.x) : position.x,
                            y: gridSnap ? snapToGrid(position.y) : position.y,
                          }
                        : w
                    )
                  );
                }}
                className={`absolute focus:outline-none ${
                  focusedWidgetId === widget.id
                    ? "ring-2 ring-indigo-500"
                    : ""
                }`}
              >
                <div
                  className="relative w-full h-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFocusedWidgetId(widget.id);
                  }}
                >
                  {focusedWidgetId === widget.id && (
                    <div className="absolute top-1 right-1 z-10 flex gap-1">
                      <button
                        className="bg-gray-700 hover:bg-red-600 p-1 rounded"
                        onClick={() => removeWidget(widget.id)}
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                      <button
                        className="bg-gray-700 hover:bg-gray-600 p-1 rounded"
                        onClick={() =>
                          setSettingsOpenId((id) =>
                            id === widget.id ? null : widget.id
                          )
                        }
                      >
                        <Settings className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  )}
                  {settingsOpenId === widget.id && (
                    <WidgetSettingsMenu widget={widget} />
                  )}
                  <Component data={widget.data} />
                </div>
              </Rnd>
            );
          })}
        </div>
      </main>
    </div>
  );
}