import { Badge, Button, Container, Flex, Heading, Text } from 'theme-ui'
import { motion } from 'framer-motion'
import { useTeam } from '../TeamContext'
import { RSVP_URL, SLACK_URL, extProps } from '../../lib/links'
export default function HeroContent() {
  const { team } = useTeam()
  return (
    <Container sx={{ py: [6, 7], textAlign: 'center', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <motion.div
        initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.7, delay: 0.1, type: 'spring', bounce: 0.3 }}
      >
        <Badge
          variant="pill"
          sx={{
            mb: 3,
            textTransform: 'uppercase',
            bg: `rgba(${team.colorRgb}, 0.15)`,
            color: team.color,
            border: '1px solid',
            borderColor: `rgba(${team.colorRgb}, 0.4)`,
            fontSize: 0,
            letterSpacing: '0.1em',
          }}
        >
          A Hack Club event
        </Badge>
        <Heading
          as="h1"
          variant="ultratitle"
          sx={{
            fontSize: [5, 6, 7, 8],
            fontStyle: 'italic',
            letterSpacing: '-0.02em',
            color: 'white',
            mb: 2,
            lineHeight: 'title',
            position: 'relative',
          }}
        >
          Hack up a project.
          <Text
            as="span"
            sx={{
              display: 'block',
              color: team.color,
              textShadow: `0 0 30px rgba(${team.colorRgb}, 0.5)`,
              mt: 1,
            }}
          >
            Race in Japan.
          </Text>
        </Heading>

        <Text
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: [100, 160, 200],
            fontWeight: '900',
            color: `rgba(${team.colorRgb}, 0.03)`,
            pointerEvents: 'none',
            userSelect: 'none',
            whiteSpace: 'nowrap',
            zIndex: -1,
          }}
        >
          ピットストップ
        </Text>
        <Text as="p" variant="lead" sx={{ maxWidth: 'copy', mx: 'auto', color: '#bbb', mb: 4 }}>
          Pitstop is Hack Club's international hardware challenge. Build something incredible, ship it to the world, and earn your spot to fly to Japan — where you'll build and race real go-karts with teen hackers from around the globe.
        </Text>

        <Flex sx={{ justifyContent: 'center', flexWrap: 'wrap', gap: 3, mb: 4 }}>
          <Button
            as="a"
            href={RSVP_URL}
            {...extProps}
            sx={{
              bg: team.color,
              color: '#fff',
              textTransform: 'uppercase',
              fontStyle: 'italic',
              fontWeight: 'bold',
              fontSize: [2, 3],
              letterSpacing: '0.05em',
              px: [4, 5],
              py: [2, 3],
              borderRadius: 'default',
              boxShadow: `0 4px 20px rgba(${team.colorRgb}, 0.4)`,
              transition: 'all 0.2s ease',
              cursor: 'pointer',
              '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: `0 8px 30px rgba(${team.colorRgb}, 0.5)`,
              }
            }}
          >
            RSVP Now
          </Button>
          <Button
            as="a"
            href={SLACK_URL}
            {...extProps}
            sx={{
              bg: 'transparent',
              color: '#fff',
              border: '2px solid',
              borderColor: '#555',
              fontStyle: 'italic',
              fontWeight: 'bold',
              fontSize: [2, 3],
              px: [4, 5],
              py: [2, 3],
              borderRadius: 'default',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: team.color,
                color: team.color,
                transform: 'translateY(-3px)',
              }
            }}
          >
            Join the Slack
          </Button>
        </Flex>
        <Text as="p" variant="caption" sx={{ color: '#666', mb: 0 }}>
          Free · Open to students and teenagers worldwide · More details coming soon :tm:
        </Text>
      </motion.div>
    </Container>
  )
}
