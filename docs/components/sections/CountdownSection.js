import { Box, Container, Text } from 'theme-ui'
import { motion } from 'framer-motion'
import { useTeam } from '../TeamContext'
import CountdownTimer from '../CountdownTimer'
const RACE_START = '2027-10-10T12:00:00Z'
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
            Race in
          </Text>
          <CountdownTimer targetDate={RACE_START} />
        </motion.div>
      </Container>
    </Box>
  )
}
