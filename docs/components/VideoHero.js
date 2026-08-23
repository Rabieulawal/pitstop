import { useState, useEffect, useRef } from 'react'
import { Box, IconButton } from 'theme-ui'
import { motion, AnimatePresence } from 'framer-motion'
import { useTeam } from './TeamContext'
export default function VideoHero({ children, ...props }) {
  const { team } = useTeam()
  const [mounted, setMounted] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const videoRef = useRef(null)
  useEffect(() => {
    setMounted(true)
  }, [])
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted
    }
  }, [isMuted, team.id])
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh',
      }}
      {...props}
    >

      {mounted && (
        <AnimatePresence mode="wait">
          <motion.div
            key={team.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 0,
            }}
          >
            <Box
              as="video"
              ref={videoRef}
              src={`/Pitstop-Temporary-Draft/videos/${team.id}.mp4`}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover', 
                objectPosition: 'center 70%', 
                opacity: 0.4, 
              }}
            />
          </motion.div>
        </AnimatePresence>
      )}

      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 30% 20%, rgba(${team?.colorRgb || '255,0,60'}, 0.2) 0%, transparent 60%), linear-gradient(180deg, #0a0a0a 0%, #050505 100%)`,
          zIndex: -1,
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.9) 100%)',
          zIndex: 1,
        }}
      />

      {mounted && (
        <Box
          as="button"
          onClick={() => setIsMuted(!isMuted)}
          sx={{
            position: 'absolute',
            bottom: 24,
            left: 24,
            zIndex: 99,
            background: 'rgba(0, 0, 0, 0.5)',
            border: `1px solid rgba(${team?.colorRgb || '255,255,255'}, 0.3)`,
            color: 'white',
            borderRadius: '50%',
            width: 48,
            height: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            backdropFilter: 'blur(10px)', 
            '&:hover': {
              background: 'rgba(0, 0, 0, 0.8)',
              border: `1px solid ${team?.color || 'white'}`,
              transform: 'scale(1.05)',
            }
          }}
          title={isMuted ? 'Unmute Background Video' : 'Mute Background Video'}
        >
          {isMuted ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
          )}
        </Box>
      )}

      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
        }}
      >
        {children}
      </Box>
    </Box>
  )
}
