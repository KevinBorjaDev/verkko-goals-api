import { getGoalsService } from "../services/goal.service.js"



export const getGoals = async (req, res) => {
  console.log('GET GOALS')
  const goals = await getGoalsService()
  return res.json(goals)
}