import type { DegreeModel } from "./degree-model"

export interface BeltModel {
  id: number
  date: string
  color: 'WHITE' | "GRAY" | "YELLOW" | "ORANGE" | "GREEN" | "BLUE" | "PURPLE" | "BROWN" | "BLACK"
  practitionerId: number
  degrees: DegreeModel[]
}
