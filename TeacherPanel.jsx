import OralNarrative from './activities/OralNarrative';
import PhonemeIntro from './activities/PhonemeIntro';
import SoundSort from './activities/SoundSort';
import Segmenting from './activities/Segmenting';
import Blending from './activities/Blending';
import SegmentingBoard from './activities/SegmentingBoard';
import OldMacDonald from './activities/OldMacDonald';
import FindTargetWord from './activities/FindTargetWord';
import WordWizard from './activities/WordWizard';
import LeafGame from './activities/LeafGame';
import SmallGroupReading from './activities/SmallGroupReading';
import Generic from './activities/Generic';
import WordChain from './activities/WordChain';
import WordReveal from './activities/WordReveal';

const REGISTRY = {
  'generic': Generic,
  'word-chain': WordChain,
  'word-reveal': WordReveal,
  'oral-narrative': OralNarrative,
  'phoneme-intro': PhonemeIntro,
  'sound-sort': SoundSort,
  'segmenting': Segmenting,
  'blending': Blending,
  'segmenting-board': SegmentingBoard,
  'old-macdonald': OldMacDonald,
  'find-target-word': FindTargetWord,
  'word-wizard': WordWizard,
  'leaf-game': LeafGame,
  'small-group-reading': SmallGroupReading,
};

export default function ActivityRenderer({ section }) {
  const Component = REGISTRY[section.type];
  if (!Component) {
    return (
      <div className="stage-inner">
        <h2 className="section-title">{section.title}</h2>
        <p className="center-text muted">No renderer registered for activity type "{section.type}".</p>
      </div>
    );
  }
  return <Component section={section} />;
}
