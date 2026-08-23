import { useState } from 'react'
import { Box, Card, Text } from 'theme-ui'
import { useTeam } from './TeamContext'
const Faq = ({ items }) => {
  const [openId, setOpenId] = useState(items[0]?.id ?? null)
  const { team } = useTeam()
  return (
    <Box as="dl" sx={{ m: 0 }}>
      {items.map(item => {
        const isOpen = openId === item.id
        return (
          <Card
            key={item.id}
            variant="primary"
            sx={{
              p: 0,
              mb: 3,
              overflow: 'hidden',
              bg: 'rgba(17, 17, 17, 0.8)',
              border: '1px solid',
              borderColor: isOpen ? team.color : '#333',
              borderLeft: '3px solid',
              borderLeftColor: isOpen ? team.color : '#444',
              transition: 'all .2s ease-in-out',
              ...(isOpen && { boxShadow: `0 4px 20px rgba(${team.colorRgb}, 0.15)` })
            }}
          >
            <Text as="dt" sx={{ m: 0 }}>
              <Box
                as="button"
                id={`faq-button-${item.id}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                sx={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 3,
                  p: 3,
                  bg: 'transparent',
                  color: isOpen ? team.color : '#eee',
                  border: 0,
                  fontFamily: 'inherit',
                  fontSize: [2, 3],
                  fontWeight: 'bold',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'color .15s ease-in-out',
                  ':hover': {
                    color: team.color
                  },
                  ':focus-visible': {
                    color: team.color,
                    outline: 'none',
                    boxShadow: `0 0 0 2px ${team.color}`
                  },
                  '> svg': {
                    flexShrink: 0,
                    transition: 'transform .2s ease-in-out',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                  }
                }}
              >
                {item.question}
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentcolor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </Box>
            </Text>
            <Box
              as="dd"
              id={`faq-panel-${item.id}`}
              sx={{
                m: 0,
                maxHeight: isOpen ? '40rem' : 0,
                overflow: 'hidden',
                opacity: isOpen ? 1 : 0,
                visibility: isOpen ? 'visible' : 'hidden',
                transition:
                  'max-height .25s ease-in-out, opacity .25s ease-in-out'
              }}
            >
              <Text
                as="p"
                sx={{ m: 0, px: 3, pb: 3, color: '#aaa', fontSize: 2 }}
              >
                {item.answer}
              </Text>
            </Box>
          </Card>
        )
      })}
    </Box>
  )
}
export default Faq
