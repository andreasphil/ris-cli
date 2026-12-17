import { describe, expect, it } from "vitest";
import { representationPath, type DocumentKind } from "./factory.ts";

const KIND: DocumentKind = { path: "/v1/x", noun: "x", exampleDocumentNumber: "A1" };

describe("representationPath", () => {
  it("appends the extension to the document number", () => {
    expect(representationPath(KIND, "A1", "pdf")).toBe("/v1/x/A1.pdf");
  });

  it("nests the representation when the kind requires it", () => {
    expect(representationPath({ ...KIND, nestedRepresentations: true }, "A 1", "xml")).toBe(
      "/v1/x/A%201/A%201.xml",
    );
  });
});
