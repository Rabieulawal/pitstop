import { useState } from 'react'
import { Box, Text, Heading, Flex, Grid } from 'theme-ui'
import { motion, AnimatePresence } from 'framer-motion'
import teams from '../data/teams'
const MotionBox = motion(Box)
export default function TeamPicker({ onSelect }) {
  const [hoveredTeam, setHoveredTeam] = useState(null)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: 0.1 },
    },
    exit: { opacity: 0, y: -40, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } },
  }
  const cardVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', bounce: 0.3, duration: 0.6 } },
  }
  const bgColor = hoveredTeam
    ? `radial-gradient(circle at center, rgba(${hoveredTeam.colorRgb}, 0.08) 0%, #050505 60%)`
    : 'radial-gradient(circle at center, #0a0a0a 0%, #050505 60%)'
  return (
    <AnimatePresence>
      <MotionBox
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: bgColor,
          transition: 'background 0.4s ease',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: [3, 4],
          overflowY: 'auto',
        }}
      >

        <Box sx={{ textAlign: 'center', mb: [4, 5] }}>
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Text
              sx={{
                color: hoveredTeam ? hoveredTeam.color : '#555',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                fontSize: ['10px', '12px'],
                fontWeight: 'bold',
                mb: 2,
                transition: 'color 0.3s ease',
              }}
            >
              Select your constructor
            </Text>
          </motion.div>
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Heading
              as="h1"
              sx={{
                color: 'white',
                fontSize: [5, 6, 7],
                fontStyle: 'italic',
                fontWeight: '900',
                mb: 2,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
              }}
            >
              Choose Your Team
            </Heading>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <Text sx={{ color: '#666', fontSize: [1, 2], maxWidth: '400px', mx: 'auto' }}>
              Your choice themes the entire site — colors, videos, and vibes.
            </Text>
          </motion.div>
        </Box>

        <Grid
          columns={[2, 2, 5]}
          gap={[2, 3]}
          sx={{ width: '100%', maxWidth: '900px' }}
        >
          {teams.map(team => (
            <MotionBox
              key={team.id}
              variants={cardVariants}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onHoverStart={() => setHoveredTeam(team)}
              onHoverEnd={() => setHoveredTeam(null)}
              onClick={() => onSelect(team.id)}
              sx={{
                position: 'relative',
                bg: '#111',
                border: '1px solid',
                borderColor: hoveredTeam?.id === team.id ? team.color : '#222',
                borderRadius: '12px',
                p: [3, 3],
                cursor: 'pointer',
                overflow: 'hidden',
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                boxShadow: hoveredTeam?.id === team.id
                  ? `0 0 20px rgba(${team.colorRgb}, 0.3), inset 0 0 30px rgba(${team.colorRgb}, 0.05)`
                  : 'none',
              }}
            >

              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  bg: team.color,
                  opacity: hoveredTeam?.id === team.id ? 1 : 0.5,
                  transition: 'opacity 0.2s',
                }}
              />

              <Box
                sx={{
                  width: '60px',
                  height: '36px',
                  mb: 3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                }}
              >
                <img 
                  src={team.logo} 
                  alt={team.name + ' logo'} 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.5))'
                  }} 
                />
              </Box>
              <Text
                sx={{
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: [1, 2],
                  lineHeight: 1.2,
                }}
              >
                {team.name}
              </Text>
            </MotionBox>
          ))}
        </Grid>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Text
            sx={{
              mt: [4, 5],
              color: '#444',
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
            }}
          >
            You can change this later anytime
          </Text>
        </motion.div>
      </MotionBox>
    </AnimatePresence>
  )
}
