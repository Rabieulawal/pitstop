import React, { useState, useEffect } from 'react'
import { Box, Flex, Text } from 'theme-ui'
import { motion } from 'framer-motion'
import { useTeam } from './TeamContext'
const MotionText = motion(Text)
export default function CountdownTimer({ targetDate }) {
  const { team } = useTeam()
  const teamColor = team?.color || '#ff0000'
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date()
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    }
    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      }
    }
    return timeLeft
  }
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [targetDate])
  if (!mounted) return <Box sx={{ height: ['72px', '96px', '120px'] }} /> 
  const formatUnit = (value) => {
    return value.toString().padStart(2, '0')
  }
  const TimerUnit = ({ value, label }) => (
    <Flex sx={{ flexDirection: 'column', alignItems: 'center', mx: [1, 2] }}>
      <Text
        sx={{
          color: 'white',
          fontSize: [4, 5, 6],
          fontFamily: '"Titillium Web", "SF Mono", monospace',
          fontWeight: 'bold',
          lineHeight: 1
        }}
      >
        {formatUnit(value)}
      </Text>
      <Text sx={{ color: '#888', fontSize: [0, 1], textTransform: 'uppercase', mt: 1 }}>
        {label}
      </Text>
    </Flex>
  )
  const Separator = () => (
    <Text
      sx={{
        color: teamColor,
        fontSize: [4, 5, 6],
        fontFamily: '"Titillium Web", "SF Mono", monospace',
        fontWeight: 'bold',
        lineHeight: 1,
        mx: 1,
        mt: '-24px' 
      }}
    >
      :
    </Text>
  )
  return (
    <Flex sx={{ alignItems: 'center', justifyContent: 'center' }}>
      <TimerUnit value={timeLeft.days} label="Days" />
      <Separator />
      <TimerUnit value={timeLeft.hours} label="Hours" />
      <Separator />
      <TimerUnit value={timeLeft.minutes} label="Minutes" />
      <Separator />
      <Flex sx={{ flexDirection: 'column', alignItems: 'center', mx: [1, 2] }}>
        <MotionText
          key={timeLeft.seconds}
          initial={{ opacity: 0.5, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          sx={{
            color: 'white',
            fontSize: [4, 5, 6],
            fontFamily: '"Titillium Web", "SF Mono", monospace',
            fontWeight: 'bold',
            lineHeight: 1
          }}
        >
          {formatUnit(timeLeft.seconds)}
        </MotionText>
        <Text sx={{ color: '#888', fontSize: [0, 1], textTransform: 'uppercase', mt: 1 }}>
          Seconds
        </Text>
      </Flex>
    </Flex>
  )
}
