// Which component renders each section type, by the type's name in BackGold.
// `<Section components={sections}>` (from @backgold/astro) looks a section up
// here as '<Type>:<variant>' first, where the variant is the section's stored
// layout (the Layout chosen in BackGold), then as '<Type>'; a type that is
// not listed renders through the package's DefaultSection, so a block
// BackGold adds later still shows. The areas (src/layouts/Site.astro and the
// Sidebar in src/pages/[...path].astro) draw their sections through this map
// too, TakeoverBanner among them.
//
// Money and consent modules (Donate, FormBlock, PollBlock, Petition, Store,
// Event, Calendar, SignupCapture, SocialFrame, Advocacy) are deliberately
// not listed: they render as BackGold's own embed, which keeps contribution
// limits, receipts and consent on BackGold's side. Do not add them here.
//
// To give one layout a component of its own, add it as '<Type>:<layout>'
// (for example 'Hero:split'); every other layout of the type keeps '<Type>'.
//
// Murta for Governor's layouts (each component's header says what it draws;
// the README's table lists them for the owner, who picks them by name in
// BackGold's page editor):
//   Hero · Cover           the stage: rig, Capitol, house lights, the Pit's lip
//   Hero · Statement       the /join opening
//   QuoteStrip · Ticker    the LED marquee of endorsements
//   About · Letter         a track's opening: TRK line, heading, lead
//   About · Books          The Record: the timeline and the pull quote
//   Issues · Rows          the bio trio
//   Issues · Cards         The Set: planks in a ruled grid
//   Issues · Drawer        Voices of Washington: the hotline and the Pit
//   Issues · Numbered      Get on the Stage: numbered step panels
//   Issues · Steps         the /join scrollytelling set with its deck
//   StatCards · Wall       the figures chips
//   StatCards · Row        gold-edged tiles in a row
//   Portfolio · Strip      On Stage: photos and the Follow chips
//   Map · Directory        the 39 County Tour
//   Cta · Banner           the drop: a centered finale
// A Hero that opens a page is drawn through LeadingHero.astro, which picks
// Cover and Statement itself.

import About from './About.astro'
import Blog from './Blog.astro'
import CandidateRoster from './CandidateRoster.astro'
import Collection from './Collection.astro'
import ContentPost from './ContentPost.astro'
import Countdown from './Countdown.astro'
import Cta from './Cta.astro'
import EventsList from './EventsList.astro'
import Hero from './Hero.astro'
import HeroStage from './HeroStage.astro'
import HeroStatement from './HeroStatement.astro'
import Issues from './Issues.astro'
import Leaderboard from './Leaderboard.astro'
import MapSection from './Map.astro'
import MovementMap from './MovementMap.astro'
import MovementTicker from './MovementTicker.astro'
import PdfEmbed from './PdfEmbed.astro'
import PlatformPlanks from './PlatformPlanks.astro'
import Progress from './Progress.astro'
import QuoteStrip from './QuoteStrip.astro'
import SocialFeed from './SocialFeed.astro'
import StatCards from './StatCards.astro'
import TakeoverBanner from './TakeoverBanner.astro'
import TeamGrid from './TeamGrid.astro'
import VideoEmbed from './VideoEmbed.astro'
import AboutTrack from './AboutTrack.astro'
import BioTrio from './BioTrio.astro'
import CountyTour from './CountyTour.astro'
import CtaDrop from './CtaDrop.astro'
import Figures from './Figures.astro'
import Marquee from './Marquee.astro'
import MembershipSet from './MembershipSet.astro'
import OnStage from './OnStage.astro'
import RecordSection from './RecordSection.astro'
import SetPlanks from './SetPlanks.astro'
import StageSteps from './StageSteps.astro'
import StatRow from './StatRow.astro'
import Voices from './Voices.astro'

export const sections = {
  Hero,
  About,
  Issues,
  StatCards,
  Cta,
  QuoteStrip,
  VideoEmbed,
  PdfEmbed,
  Progress,
  Countdown,
  Map: MapSection,
  MovementMap,
  Blog,
  Collection,
  ContentPost,
  EventsList,
  PlatformPlanks,
  CandidateRoster,
  TeamGrid,
  Leaderboard,
  SocialFeed,
  MovementTicker,
  TakeoverBanner,

  'Hero:cover': HeroStage,
  'Hero:statement': HeroStatement,
  'QuoteStrip:ticker': Marquee,
  'About:letter': AboutTrack,
  'About:books': RecordSection,
  'Issues:rows': BioTrio,
  'Issues:cards': SetPlanks,
  'Issues:drawer': Voices,
  'Issues:numbered': StageSteps,
  'Issues:steps': MembershipSet,
  'StatCards:wall': Figures,
  'StatCards:row': StatRow,
  'Portfolio:strip': OnStage,
  'Map:directory': CountyTour,
  'Cta:banner': CtaDrop,
}
