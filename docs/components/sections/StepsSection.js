import { useRef } from 'react'
import { Box, Container, Grid, Heading, Text } from 'theme-ui'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTeam } from '../TeamContext'
import { staggerContainer } from '../../lib/motion'
import steps from '../../data/steps'
import StepCard from './StepCard'
export default function StepsSection() {
  const { team } = useTeam()
  const stepsRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ['start end', 'end start']
  })
  const kartX = useTransform(scrollYProgress, [0, 1], ['0%', '80%'])
  return (
    <Box
      as="section"
      ref={stepsRef}
      sx={{
        bg: '#050505',
        py: [6, 7],
        position: 'relative',
        overflow: 'hidden',
      }}
    >

      <Box sx={{ display: ['none', 'none', 'block'] }}>

        <Box sx={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', bg: '#111' }} />

        <motion.div
          style={{
            scaleX: scrollYProgress,
            transformOrigin: 'left',
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: '2px',
            background: `linear-gradient(90deg, transparent, ${team.color})`,
            boxShadow: `0 0 20px ${team.color}`,
            zIndex: 1,
          }}
        />
        <motion.div
          style={{
            x: kartX,
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            left: 0,
            zIndex: 10,
            fontSize: '3rem',
            filter: `drop-shadow(0 0 15px ${team.color})`,
          }}
        >
          🏎️
        </motion.div>
      </Box>
      <Container sx={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <Text
            as="p"
            sx={{
              textAlign: 'center',
              color: team.color,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              fontSize: 1,
              fontWeight: 'bold',
              mb: 3,
            }}
          >
            How it works
          </Text>
          <Heading as="h2" variant="title" sx={{ textAlign: 'center', fontStyle: 'italic', color: 'white', mb: [5, 6], fontSize: [5, 6, 7], textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
            From your desk to the track
          </Heading>
          <Grid columns={[1, 3]} gap={[4, 5]}>
            {steps.map(s => (
              <StepCard key={s.n} step={s} />
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  )
}
