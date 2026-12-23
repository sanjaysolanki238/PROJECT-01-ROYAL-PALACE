import { FloatingTemplateControls } from '../SharedControls';

export default function MusicControls(props) {
  return (
    <FloatingTemplateControls
      isEmbedded={props.isEmbedded}
      onBack={props.onBack}
      isPlaying={props.isPlaying}
      onToggleAudio={props.onToggleAudio}
      audioLabel={props.audioLabel}
      motionPaused={props.motionPaused}
      onToggleMotion={props.onToggleMotion}
      accentBg="bg-gradient-to-r from-amber-300 to-amber-500 text-[#18070B]"
    />
  );
}
