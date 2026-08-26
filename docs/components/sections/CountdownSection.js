import { Box, Container, Text } from 'theme-ui'
import { motion } from 'framer-motion'
import { useTeam } from '../TeamContext'
import CountdownTimer from '../CountdownTimer'
const DEADLINE = '2026-12-31T23:59:59Z'
export default function CountdownSection() {
  const { team } = useTeam()
  return (
    <Box sx={{ bg: '#050505', py: [4, 5], borderBottom: `1px solid rgba(${team.colorRgb}, 0.2)` }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Text
            as="p"
            sx={{
              textAlign: 'center',
              color: team.color,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontSize: 0,
              fontWeight: 'bold',
              mb: 3,
            }}
          >
            Time until launch
          </Text>
          <CountdownTimer targetDate={DEADLINE} />
        </motion.div>
      </Container>
    </Box>
  )
}
