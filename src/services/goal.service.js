import { Goal } from "../models/goal.model.js"


export const getGoalsService = async () => {
  return Goal.find();
}