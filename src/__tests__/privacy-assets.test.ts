import { describe, expect, it } from "vitest"
import portfolioDb from "../portfolio-db.json"

describe("portfolio privacy & local asset invariants", () => {
  it("contains zero third-party screenshot proxy URLs (mini.s-shot.ru)", () => {
    const serialized = JSON.stringify(portfolioDb)
    expect(serialized).not.toContain("mini.s-shot.ru")
  })

  it("uses local /images/catlab-preview.svg for Catlab POS", () => {
    expect(portfolioDb.catlabPos.iconUrl).toBe("/images/catlab-preview.svg")
  })
})
