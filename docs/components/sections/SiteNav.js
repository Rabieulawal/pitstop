import { Box, Button, Container, Flex, Heading, Link } from 'theme-ui'
import { useTeam } from '../TeamContext'
import { RSVP_URL, SLACK_URL, extProps } from '../../lib/links'
export default function SiteNav() {
  const { team } = useTeam()
  return (
    <Box
      as="nav"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        bg: 'rgba(5, 5, 5, 0.85)',
        borderBottom: '1px solid',
        borderColor: `rgba(${team.colorRgb}, 0.3)`,
      }}
    >
      <Container>
        <Flex sx={{ alignItems: 'center', justifyContent: 'space-between', py: 3 }}>
          <Heading
            as="p"
            sx={{
              mb: 0,
              fontSize: [2, 3],
              fontStyle: 'italic',
              fontWeight: 'bold',
              color: team.color,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            <Link href="/" {...extProps} sx={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
              <Box
                as="img"
                src="/logo.png"
                alt="Pitstop Logo"
                sx={{ height: ['30px', '40px'], width: 'auto' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <span style={{ display: 'none' }}>PITSTOP</span>
            </Link>
          </Heading>
          <Flex sx={{ gap: 3, alignItems: 'center' }}>
            <Link href={SLACK_URL} {...extProps} sx={{ color: '#aaa', fontSize: 1, textDecoration: 'none', '&:hover': { color: team.color } }}>
              Slack
            </Link>
            <Button
              as="a"
              href={RSVP_URL}
              {...extProps}
              sx={{
                bg: team.color,
                color: '#fff',
                fontSize: 1,
                py: 1,
                px: 3,
                fontWeight: 'bold',
                fontStyle: 'italic',
                textTransform: 'uppercase',
                letterSpacing: '0.03em',
                borderRadius: 'default',
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  transform: 'translateY(-1px)',
                  boxShadow: `0 4px 12px rgba(${team.colorRgb}, 0.4)`,
                }
              }}
            >
              RSVP
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}
