import { Box, Container, Flex, Grid, Heading, Link, Text } from 'theme-ui'
import { useTeam } from '../TeamContext'
import { RSVP_URL, SLACK_URL, extProps } from '../../lib/links'
export default function SiteFooter() {
  const { team } = useTeam()
  return (
    <Box
      as="footer"
      sx={{
        bg: '#050505',
        color: 'white',
        borderTop: '2px solid',
        borderColor: team.color,
        backgroundImage: `repeating-linear-gradient(
          45deg,
          transparent,
          transparent 2px,
          rgba(255,255,255,0.01) 2px,
          rgba(255,255,255,0.01) 4px
        )`,
      }}
    >
      <Container sx={{ py: [4, 5] }}>
        <Grid columns={[1, null, 3]} gap={[4, 5]}>
          <Box>
            <Heading
              as="p"
              sx={{
                mb: 2,
                fontStyle: 'italic',
                fontWeight: 'bold',
                color: team.color,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              PITSTOP
            </Heading>
            <Text as="p" sx={{ color: '#888', fontSize: 1, mb: 0 }}>
              Build hardware. Ship projects. Race go-karts in Japan. A Hack Club event for teenagers worldwide.
            </Text>
          </Box>
          <Box>
            <Heading as="p" variant="subheadline" sx={{ mb: 2, color: 'white' }}>
              Get involved
            </Heading>
            <Flex sx={{ flexDirection: 'column' }}>
              <Link href={RSVP_URL} {...extProps} sx={{ color: '#aaa', py: 1, fontSize: 1, textDecoration: 'none', '&:hover': { color: team.color } }}>
                RSVP Now
              </Link>
              <Link href={SLACK_URL} {...extProps} sx={{ color: '#aaa', py: 1, fontSize: 1, textDecoration: 'none', '&:hover': { color: team.color } }}>
                Join the Slack
              </Link>
            </Flex>
          </Box>
          <Box>
            <Heading as="p" variant="subheadline" sx={{ mb: 2, color: 'white' }}>
              <Link href="https://hackclub.com" {...extProps} sx={{ color: 'white', textDecoration: 'none' }}>
                Hack Club
              </Link>
            </Heading>
            <Text as="p" sx={{ color: '#888', fontSize: 1, mb: 0 }}>
              A worldwide nonprofit network of teen hackers & coding clubs.
            </Text>
          </Box>
        </Grid>
        <Text as="p" variant="caption" sx={{ mt: 5, mb: 0, textAlign: 'center', color: '#555' }}>
          © {new Date().getFullYear()} Hack Club · Made by teens, for teens &gt;:)
        </Text>
      </Container>
    </Box>
  )
}
