import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import teams, { DEFAULT_TEAM } from '../data/teams'
const TeamContext = createContext({
  team: DEFAULT_TEAM,
  setTeamById: () => {},
})
const STORAGE_KEY = 'pitstop-team'
export function TeamProvider({ children }) {
  const [team, setTeam] = useState(DEFAULT_TEAM)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const found = teams.find(t => t.id === saved)
        if (found) setTeam(found)
      }
    } catch (e) {
    }
  }, [])
  const setTeamById = useCallback((id) => {
    const found = teams.find(t => t.id === id)
    if (found) {
      setTeam(found)
      try {
        localStorage.setItem(STORAGE_KEY, id)
      } catch (e) {
      }
    }
  }, [])
  return (
    <TeamContext.Provider value={{ team, setTeamById }}>

      <style jsx global>{`
        :root {
          --accent: ${team.color};
          --accent-rgb: ${team.colorRgb};
          --accent-glow: 0 0 20px rgba(${team.colorRgb}, 0.5);
          --accent-glow-lg: 0 0 40px rgba(${team.colorRgb}, 0.4);
          --accent-border: 1px solid rgba(${team.colorRgb}, 0.3);
        }
      `}</style>
      {children}
    </TeamContext.Provider>
  )
}
export function useTeam() {
  return useContext(TeamContext)
}
export default TeamContext
