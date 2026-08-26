import { Box, Heading, Text } from 'theme-ui'
import { motion } from 'framer-motion'
import { useTeam } from '../TeamContext'
import { staggerItem } from '../../lib/motion'
export default function StepCard({ step }) {
  const { team } = useTeam()
  return (
    <motion.div variants={staggerItem}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          bg: 'rgba(10, 10, 10, 0.95)',
          borderTop: '4px solid',
          borderColor: team.color,
          color: 'white',
          p: [4, 5],
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: `0 20px 40px rgba(0,0,0,0.8), 0 0 30px rgba(${team.colorRgb}, 0.15)`,
          }
        }}
      >
        <Box sx={{
          position: 'absolute',
          top: 0, left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at top, rgba(${team.colorRgb}, 0.15), transparent 70%)`,
          pointerEvents: 'none',
        }} />
        <Text
          as="p"
          sx={{
            fontSize: [5, 6],
            fontWeight: '900',
            fontStyle: 'italic',
            color: 'transparent',
            WebkitTextStroke: `1px ${team.color}`,
            mb: 3,
            lineHeight: 1,
            fontFamily: '"Phantom Sans", system-ui, sans-serif',
          }}
        >
          {step.n}
        </Text>
        <Heading as="h3" variant="subheadline" sx={{ mb: 3, color: 'white', fontSize: [3, 4] }}>
          {step.title}
        </Heading>
        <Text as="p" sx={{ color: '#aaa', my: 0, lineHeight: 1.6, fontSize: [2, 3] }}>
          {step.body}
        </Text>
      </Box>
    </motion.div>
  )
}
