import { useSyncExternalStore } from "react";
import { tutorialStore } from "@Stores/tutorial";

export function useSkipTutorial() {
  return useSyncExternalStore(tutorialStore.subscribe, tutorialStore.isSkipped);
}
