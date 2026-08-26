import { Box, Container, Heading, Text } from 'theme-ui'
import { motion } from 'framer-motion'
import { useTeam } from '../TeamContext'
import Faq from '../faq'
export default function FaqSection({ items }) {
  const { team } = useTeam()
  return (
    <Box as="section" sx={{ bg: '#0a0a0a', py: [5, 6], color: 'white' }}>
      <Container sx={{ maxWidth: 'copyPlus' }}>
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
              mb: 2,
            }}
          >
            Questions
          </Text>
          <Heading as="h2" variant="title" sx={{ textAlign: 'center', fontStyle: 'italic', mb: [4, 5] }}>
            Frequently asked questions
          </Heading>
        </motion.div>
        <Faq items={items} />
      </Container>
    </Box>
  )
}
