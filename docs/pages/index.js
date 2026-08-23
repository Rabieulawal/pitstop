import { useState, useRef } from 'react'
import { Badge, Box, Button, Card, Container, Flex, Grid, Heading, Link, Text } from 'theme-ui'
import { motion, useScroll, useTransform } from 'framer-motion'
import Head from 'next/head'
import Meta from '@hackclub/meta'
import Intro from '../components/Intro'
import TeamPicker from '../components/TeamPicker'
import TeamChanger from '../components/TeamChanger'
import VideoHero from '../components/VideoHero'
import CountdownTimer from '../components/CountdownTimer'
import Faq from '../components/faq'
import faqs from '../data/faq'
import { useTeam } from '../components/TeamContext'
const RSVP_URL = 'https://rsvp.hackclub.community/pitstop'
const SLACK_URL = 'https://app.slack.com/client/E09V59WQY1E/C0BLRSUAWPR'
const extProps = { target: '_blank', rel: 'noopener noreferrer' }
const DEADLINE = '2026-12-31T23:59:59Z'
const steps = [
  { n: '01', title: 'Build & Ship', body: 'Design and build a hardware or software project — go-kart dashboards, telemetry systems, custom controllers, or anything in automotive tech. Ship it to the world.' },
  { n: '02', title: 'Earn Your Spot', body: "The most impressive projects earn a place on the final crew. Show us what you can do, and we'll fly you out to Japan." },
  { n: '03', title: 'Race in Japan', body: 'Team up with the best teen builders from around the globe. Build real go-karts from scratch and race them on a track in Japan.' }
]
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
}
const staggerItem = {
  hidden: { y: 30, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', bounce: 0.4, duration: 0.8 } }
}
export default function PitstopPage() {
  const [phase, setPhase] = useState('intro') 
  const { team, setTeamById } = useTeam()
  const stepsRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ['start end', 'end start']
  })
  const kartX = useTransform(scrollYProgress, [0, 1], ['0%', '80%'])
  const handleIntroDone = () => setPhase('teamPick')
  const handleTeamSelect = (id) => {
    setTeamById(id)
    setPhase('site')
  }
  return (
    <>
      <Head>
        <Meta
          name="Pitstop"
          title="Hack up a project, Race in Japan"
          description="Pitstop is a Hack Club event where teens build hardware & automotive software to earn a spot building and racing real go-karts in Japan."
        />
      </Head>

      {phase === 'intro' && <Intro onStart={handleIntroDone} />}

      {phase === 'teamPick' && <TeamPicker onSelect={handleTeamSelect} />}

      {phase === 'site' && (
        <>

          <TeamChanger />

          <VideoHero>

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
                    <Link href="https://koundinya-git.github.io/Pitstop-Temporary-Draft" {...extProps} sx={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                      <Box
                        as="img"
                        src="/Pitstop-Temporary-Draft/logo.png"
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
          </VideoHero>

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
                    <motion.div key={s.n} variants={staggerItem}>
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
                          {s.n}
                        </Text>
                        <Heading as="h3" variant="subheadline" sx={{ mb: 3, color: 'white', fontSize: [3, 4] }}>
                          {s.title}
                        </Heading>
                        <Text as="p" sx={{ color: '#aaa', my: 0, lineHeight: 1.6, fontSize: [2, 3] }}>
                          {s.body}
                        </Text>
                      </Box>
                    </motion.div>
                  ))}
                </Grid>
              </motion.div>
            </Container>
          </Box>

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
              <Faq items={faqs} />
            </Container>
          </Box>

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
        </>
      )}
    </>
  )
}