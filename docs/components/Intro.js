import { useState, useEffect, useRef } from 'react'
import { Box, Flex, Text } from 'theme-ui'
import { motion, AnimatePresence } from 'framer-motion'

export default function Intro({ onStart }) {
  const [phase, setPhase] = useState('idle') // idle | revving | videoEdit | letsgo | exit
  const [lights, setLights] = useState(0) // 0 to 5
  const audioRef = useRef(null)

  useEffect(() => {
    try {
      const audio = new Audio('/Pitstop-Temporary-Draft/engine-rev.mp3')
      audio.volume = 0.8
      audio.preload = 'auto'
      audioRef.current = audio
    } catch (e) {
      console.warn('Audio preload failed:', e)
    }
  }, [])

  const handleIgnition = () => {
    if (phase !== 'idle') return
    setPhase('revving')

    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
    }

    // Sequence the 5 red lights (F1 style)
    for (let i = 1; i <= 5; i++) {
      setTimeout(() => setLights(i), i * 280) // Lights on at 280, 560, 840, 1120, 1400ms
    }

    // AND IT'S LIGHTS OUT AND AWAY WE GO!
    setTimeout(() => {
      setLights(0) // Lights out!
      setPhase('videoEdit')
    }, 1700)
  }

  const handleVideoFinish = () => {
    setPhase('letsgo')
    setTimeout(() => {
      setPhase('exit')
      if (onStart) onStart()
    }, 1000)
  }

  return (
    <>
      <AnimatePresence>
        {phase !== 'exit' && (
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            exit={{ y: '-100vh', opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              background: 'radial-gradient(circle at center, #111 0%, #050505 100%)',
            }}
          >
            <motion.div
              animate={
                phase === 'revving'
                  ? {
                      x: [0, -3, 3, -2, 2, -1, 1, 0],
                      y: [0, 2, -2, 1, -1, 1, -1, 0],
                    }
                  : {}
              }
              transition={phase === 'revving' ? { duration: 0.4, repeat: 4 } : {}}
              style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}
            >
              {(phase === 'idle' || phase === 'revving') && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                >
                  {/* F1 5-RED-LIGHTS GANTRY */}
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      mb: [4, 5],
                      p: [3, 4],
                      bg: '#0a0a0a',
                      borderRadius: '16px',
                      border: '2px solid #222',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.8), inset 0 5px 15px rgba(255,255,255,0.05)',
                    }}
                  >
                    <Flex sx={{ gap: [2, 3, 4] }}>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <Box
                          key={num}
                          sx={{
                            width: ['40px', '60px', '80px'],
                            height: ['40px', '60px', '80px'],
                            borderRadius: '50%',
                            bg: lights >= num ? '#ff0000' : '#1a1a1a',
                            border: '4px solid #000',
                            position: 'relative',
                            transition: 'all 0.05s',
                            boxShadow: lights >= num 
                              ? '0 0 40px #ff0000, 0 0 80px rgba(255,0,0,0.4), inset 0 0 20px #fff' 
                              : 'inset 0 10px 10px rgba(0,0,0,0.8)',
                            '&::after': {
                              content: '""',
                              position: 'absolute',
                              top: '15%',
                              left: '15%',
                              width: '30%',
                              height: '30%',
                              borderRadius: '50%',
                              background: lights >= num ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.05)',
                              filter: 'blur(1px)',
                            }
                          }}
                        />
                      ))}
                    </Flex>
                  </Box>

                  {/* START BUTTON */}
                  <Flex sx={{ justifyContent: 'center', position: 'relative' }}>
                    <Box
                      as="button"
                      onClick={handleIgnition}
                      disabled={phase !== 'idle'}
                      sx={{
                        position: 'relative',
                        zIndex: 2,
                        width: ['140px', '180px'],
                        height: ['140px', '180px'],
                        borderRadius: '50%',
                        bg: phase === 'revving' ? '#cc0000' : '#ff003c',
                        color: 'white',
                        border: '4px solid rgba(255,255,255,0.2)',
                        cursor: phase === 'idle' ? 'pointer' : 'default',
                        fontSize: ['16px', '20px'],
                        fontWeight: '900',
                        fontFamily: '"Titillium Web", sans-serif',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        lineHeight: 1.2,
                        outline: 'none',
                        transition: 'all 0.15s ease',
                        boxShadow: phase === 'revving'
                          ? '0 0 50px rgba(255,0,0,0.8), inset 0 0 30px rgba(0,0,0,0.5)'
                          : '0 0 30px rgba(255,0,60,0.4), inset 0 4px 10px rgba(255,255,255,0.3)',
                        '&:hover': phase === 'idle' ? {
                          boxShadow: '0 0 50px rgba(255,0,60,0.6), inset 0 4px 15px rgba(255,255,255,0.5)',
                          transform: 'scale(1.05)',
                        } : {},
                        '&:active': phase === 'idle' ? {
                          transform: 'scale(0.95)',
                        } : {},
                      }}
                    >
                      {phase === 'revving' ? (
                        <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 0.1, repeat: Infinity }}>
                          IGNITION
                        </motion.span>
                      ) : (
                        <>START<br />SEQUENCE</>
                      )}
                    </Box>

                    {/* Idle pulse ring */}
                    {phase === 'idle' && (
                      <motion.div
                        animate={{ scale: [1, 1.4, 1.6], opacity: [0.5, 0.2, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          width: '100%',
                          height: '100%',
                          borderRadius: '50%',
                          border: '2px solid #ff003c',
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                  </Flex>
                </motion.div>
              )}

              {/* Subtitle hint text */}
              {phase === 'idle' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                  <Text sx={{ mt: 4, color: '#666', textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '12px', fontFamily: '"Titillium Web", sans-serif' }}>
                    Systems Ready
                  </Text>
                </motion.div>
              )}
            </motion.div>
            
            {phase === 'letsgo' && (
              <motion.div
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, type: 'spring', bounce: 0.5 }}
                style={{ textAlign: 'center' }}
              >
                <Text
                  sx={{
                    color: 'white',
                    fontSize: ['60px', '80px', '120px'],
                    fontWeight: '900',
                    fontStyle: 'italic',
                    fontFamily: '"Phantom Sans", system-ui, sans-serif',
                    textShadow: '0 0 30px #ff003c, 0 0 60px rgba(255,0,60,0.5), 0 0 100px rgba(255,0,60,0.3)',
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  LET'S GO
                </Text>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  style={{ height: 3, background: '#ff003c', margin: '12px auto 0', borderRadius: 2 }}
                />
              </motion.div>
            )}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.04 }}
            transition={{ delay: 0.5, duration: 1 }}
            style={{
              position: 'absolute',
              bottom: '5%',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 0,
            }}
          >
            <Text
              sx={{
                fontSize: ['40px', '60px'],
                fontWeight: '900',
                fontStyle: 'italic',
                color: 'white',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              PITSTOP
            </Text>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>

    <AnimatePresence>
      {phase === 'videoEdit' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'fixed',
            inset: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 99999, 
            background: 'black',
            display: 'flex', 
          }}
        >
          <Box
            as="video"
            src="/Pitstop-Temporary-Draft/videos/f1.mp4"
            autoPlay
            muted={false}
            playsInline
            onEnded={handleVideoFinish}
            onError={handleVideoFinish} 
            style={{
              width: '100vw',
              height: '100vh',
              objectFit: 'cover',
            }}
          />

          <Box
            as="button"
            onClick={handleVideoFinish}
            sx={{
              position: 'absolute',
              bottom: 30,
              right: 30,
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 4,
              px: 3,
              py: 2,
              cursor: 'pointer',
              fontFamily: '"Titillium Web", sans-serif',
              fontSize: 1,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              transition: 'all 0.2s',
              zIndex: 100000,
              '&:hover': { background: 'rgba(255,255,255,0.1)' }
            }}
          >
            Skip Intro
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  </>
  )
}
