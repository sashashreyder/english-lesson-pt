import { useLesson } from "../context/LessonContext.tsx";

export function SceneSelector() {
  const { lesson, sceneIndex, setSceneIndex } = useLesson();

  return (
    <div className="scene-selector" role="tablist" aria-label="Scenes">
      {lesson.scenes.map((scene, index) => (
        <button
          key={scene.id}
          type="button"
          role="tab"
          aria-selected={index === sceneIndex}
          className={`scene-pill${index === sceneIndex ? " is-active" : ""}`}
          onClick={() => setSceneIndex(index)}
        >
          <span>Scene {scene.number}</span>
          <small>{scene.title}</small>
        </button>
      ))}
    </div>
  );
}
