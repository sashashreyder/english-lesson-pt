import { ExternalLink } from "lucide-react";
import { useLesson } from "../context/LessonContext.tsx";
import { Bilingual } from "./Bilingual.tsx";
import { GrammarCheck } from "./GrammarCheck.tsx";
import { SceneSelector } from "./SceneSelector.tsx";
import { StoryCheck } from "./StoryCheck.tsx";
import { TurnControls } from "./TurnControls.tsx";

export function WatchPractice() {
  const { lesson, sceneIndex } = useLesson();
  const scene = lesson.scenes[sceneIndex] ?? lesson.scenes[0];

  return (
    <div className="watch">
      <Bilingual
        en="Watch each scene, listen carefully and complete the activities."
        pt="Assista a cada cena, escute com atenção e complete as atividades."
      />
      <TurnControls />
      <SceneSelector />
      {scene && (
        <article className="scene-card">
          <h3>
            Scene {scene.number} — {scene.title}
          </h3>
          <p lang="pt">{scene.titlePt}</p>
          <Bilingual en={scene.story.en} pt={scene.story.pt} />
          {scene.timestamp?.label && <p className="timestamp">{scene.timestamp.label}</p>}
        </article>
      )}
      <div className="video-wrap">
        <iframe
          title="Christmas Adventure episode"
          src={`https://www.youtube.com/embed/${lesson.videoEmbedId}`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <a href={lesson.videoUrl} target="_blank" rel="noreferrer">
          Open on YouTube <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
      <StoryCheck />
      <GrammarCheck />
    </div>
  );
}
