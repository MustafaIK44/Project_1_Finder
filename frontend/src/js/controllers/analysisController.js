import { state } from "../state.js";

export function toggleAnalysis(id, visible) {
  state.toggleAnalysis(id, visible);
}

export function removeAnalysis(id) {
  state.removeAnalysis(id);
}

export function clearAllAnalysis() {
  state.clearAll()
}