import { Box, Container, Grid, Heading, Text } from 'theme-ui'
import { motion } from 'framer-motion'
import { useTeam } from '../TeamContext'
export default function AboutSection() {
  const { team } = useTeam()
  return (
    <Box as="section" sx={{ bg: '#0a0a0a', py: [5, 6], color: 'white' }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, type: 'spring' }}
        >
          <Grid columns={[1, '1fr 1fr']} gap={[4, 5]} sx={{ alignItems: 'center' }}>
            <Box>
              <Text
                as="p"
                sx={{
                  color: team.color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  fontSize: 0,
                  fontWeight: 'bold',
                  mb: 2,
                }}
              >
                About the event
              </Text>
              <Heading as="h2" variant="title" sx={{ fontStyle: 'italic', color: 'white', mb: 3 }}>
                Build something incredible. Earn your flight to Japan.
              </Heading>
              <Text as="p" sx={{ color: '#aaa', fontSize: [2, 3], lineHeight: 'body', mb: 3 }}>
                Pitstop is Hack Club's ultimate hardware challenge for teenagers. Build anything in the world of automotive tech — sensor arrays, telemetry dashboards, custom controllers, go-kart ECUs, or LED rigs — and ship it.
              </Text>
              <Text as="p" sx={{ color: '#aaa', fontSize: [2, 3], lineHeight: 'body', mb: 0 }}>
                The top builders earn a fully-funded trip to Japan, where they'll team up with hackers from around the world, build real go-karts from the ground up, and race them on a track. No experience needed — just bring your curiosity.
              </Text>
            </Box>
            <Box
              sx={{
                bg: '#111',
                borderRadius: 'extra',
                border: '1px solid',
                borderColor: `rgba(${team.colorRgb}, 0.2)`,
                overflow: 'hidden',
                boxShadow: `0 0 40px rgba(${team.colorRgb}, 0.1)`,
              }}
            >
              <Box
                as="img"
                src="https://up.alimad.co/f/w.webp"
                alt="Go-kart racing action"
                sx={{
                  width: '100%',
                  height: 'auto',
                  aspectRatio: '4 / 3',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </Box>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  )
}
