import type { JourneyStation } from '../../types/journey'
import JourneyStationStorySection from './JourneyStationStorySection'

type JourneyStationStoryProps = {
  station: JourneyStation
}

const underReviewClaim = /\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)[ -](?:person|member)|participants?|volunteer teachers?|recognition|award|best\s+\w*\s*staff|consecutive months/i
const internalPlaceholder = /awaits? (?:a source|confirmation)|requires? (?:public-copy|contribution-copy|final public) review|replacement-ready placeholder|remain(?:s)? pending public-copy|final reflection is reserved for confirmation|contribution wording|selected metrics|public-copy confirmation|pending public-copy review/i

export function getPublicJourneyStoryLines(lines: string[]): string[] {
  return lines.filter(line => !underReviewClaim.test(line) && !internalPlaceholder.test(line))
}

export default function JourneyStationStory({ station }: JourneyStationStoryProps) {
  const sections = [
    { index: '01', title: 'WHAT HAPPENED', lines: getPublicJourneyStoryLines(station.happened) },
    { index: '02', title: 'WHAT I DID', lines: getPublicJourneyStoryLines(station.contribution) },
    { index: '03', title: 'WHAT CHANGED', lines: getPublicJourneyStoryLines(station.shift) },
    { index: '04', title: 'WHAT CAME OUT OF IT', lines: getPublicJourneyStoryLines(station.outputs) },
  ]

  return (
    <div className="journey-station-story" aria-label={`${station.title} station story`}>
      {sections.map(section => <JourneyStationStorySection key={section.index} {...section} />)}
    </div>
  )
}
