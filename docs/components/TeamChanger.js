import React, { useState } from 'react'
import { Box, Flex, Text } from 'theme-ui'
import { motion, AnimatePresence } from 'framer-motion'
import teams from '../data/teams'
import { useTeam } from './TeamContext'
const MotionBox = motion(Box)
export default function TeamChanger() {
  const { team: currentTeam, setTeamById } = useTeam()
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])
  if (!mounted || !currentTeam) return null
  return (
    <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 999 }}>
      <AnimatePresence>
        {isOpen && (
          <MotionBox
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.2 }}
            sx={{
              position: 'absolute',
              bottom: '100%',
              right: 0,
              mb: 3,
              backgroundColor: 'rgba(10, 10, 10, 0.9)',
              backdropFilter: 'blur(8px)',
              borderRadius: 8,
              p: 3,
              border: '1px solid #333',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              width: 'max-content'
            }}
          >
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 2
              }}
            >
              {teams.map((t) => (
                <Box
                  key={t.id}
                  onClick={() => {
                    setTeamById(t.id)
                    setIsOpen(false)
                  }}
                  title={t.name}
                  sx={{
                    width: 48,
                    height: 32,
                    borderRadius: 4,
                    backgroundColor: t.id === currentTeam.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    border: currentTeam.id === t.id ? `1px solid ${t.color}` : '1px solid transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 1,
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      transform: 'scale(1.05)',
                    }
                  }}
                >
                  <img src={t.logo} alt={t.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </Box>
              ))}
            </Box>
          </MotionBox>
        )}
      </AnimatePresence>
      <MotionBox
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        sx={{
          width: 50,
          height: 50,
          borderRadius: '50%',
          backgroundColor: '#111',
          cursor: 'pointer',
          boxShadow: `0 0 15px ${currentTeam.colorRgb ? `rgba(${currentTeam.colorRgb}, 0.6)` : currentTeam.color}`,
          border: `2px solid ${currentTeam.color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2
        }}
      >
        <img src={currentTeam.logo} alt="Current Team" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
      </MotionBox>
    </Box>
  )
}
