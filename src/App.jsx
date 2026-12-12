import { FloralDefs } from './components/FloralDefs'
import MusicButton from './components/MusicButton'
import Cover from './components/Cover'
import Events from './components/Events'
import Shoot from './components/Shoot'
import Blessings from './components/Blessings'
import Venue from './components/Venue'
import Closing from './components/Closing'
import { useMusic } from './lib/useMusic'

export default function App() {
  const { playing, toggle } = useMusic()
  return (
    <>
      <FloralDefs />
      <MusicButton playing={playing} onToggle={toggle} />
      <main className="wrap">
        <Cover />
        <Events />
        <Shoot />
        <Blessings />
        <Venue />
        <Closing />
      </main>
    </>
  )
}
