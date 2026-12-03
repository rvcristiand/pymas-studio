import { describe, expect, it } from "vitest";
import { presetForPlane } from "../engine/upAxis";
import type { PymasModel } from "../types/pymas";
import { defaultView, sampleUrl } from "./useModelStore";

describe("sampleUrl", () => {
  it("usa la URL remota cuando el ejemplo la tiene", () => {
    const url = "https://raw.githubusercontent.com/rvcristiand/pymas/main/x/plane_frame.json";
    expect(sampleUrl({ file: "plane_frame.json", url })).toBe(url);
  });
});

describe("defaultView", () => {
  const model = (type: string) => ({ meta: { type } }) as PymasModel;

  it("abre los modelos planos en la vista XY", () => {
    for (const type of ["plane_frame", "plane_truss", "beam", "bar"]) {
      expect(defaultView(model(type), "z")).toBe(presetForPlane("X", "Y", "z"));
    }
  });

  it("abre los modelos espaciales en isométrica", () => {
    expect(defaultView(model("space_frame"), "z")).toBe("iso");
  });
});
