import { useState } from 'react'
import Head from 'next/head'
import Meta from '@hackclub/meta'
import Intro from '../components/Intro'
import TeamPicker from '../components/TeamPicker'
import TeamChanger from '../components/TeamChanger'
import VideoHero from '../components/VideoHero'
import SiteNav from '../components/sections/SiteNav'
import HeroContent from '../components/sections/HeroContent'
import CountdownSection from '../components/sections/CountdownSection'
import AboutSection from '../components/sections/AboutSection'
import StepsSection from '../components/sections/StepsSection'
import FaqSection from '../components/sections/FaqSection'
import SiteFooter from '../components/sections/SiteFooter'
import faqs from '../data/faq'
import { useTeam } from '../components/TeamContext'

export default function PitstopPage() {
  const [phase, setPhase] = useState('intro')
  const { setTeamById } = useTeam()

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
            <SiteNav />
            <HeroContent />
          </VideoHero>

          <CountdownSection />
          <AboutSection />
          <StepsSection />
          <FaqSection items={faqs} />
          <SiteFooter />
        </>
      )}
    </>
  )
}
