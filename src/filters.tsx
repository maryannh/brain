import React from "react";
import { createRoot } from "react-dom/client";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectItem,
  SelectValue,
} from "./ui/select";

// Keep the static controls as the source of options and the no-bundle fallback.
for (const id of ["category", "kind"]) {
  const field = document.getElementById(id) as HTMLSelectElement;
  const options = Array.from(field.options);
  const mount = document.createElement("div");
  field.parentElement!.replaceWith(mount);
  const root = createRoot(mount);
  function render() {
    root.render(
      <Select
        value={field.value || "all"}
        onValueChange={(value) => {
          field.value = value === "all" ? "" : value;
          field.dispatchEvent(new Event("change"));
        }}
      >
        <SelectTrigger id={id} className="w-full bg-white text-base">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" sideOffset={5} collisionPadding={10}>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value || "all"}>
              {o.text}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>,
    );
  }
  field.addEventListener("change", render);
  render();
}
