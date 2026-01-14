import { getMap } from "./map.js";

const listeners = [];

export const state = {
  analysis: [],

  subscribe(fn) {
    listeners.push(fn);
  },

  notify() {
    listeners.forEach(fn => fn(this.analysis));
  },

  addAnalysis(analysis) {
    this.analysis.push(analysis);
    this.notify();
  },

  removeAnalysis(id) {
    const index = this.analysis.findIndex((analysis) => analysis.id === id);
    if (index === -1) return;
    
    this.analysis[index].layer.remove();
    if(this.analysis[index].marker) this.analysis[index].marker.remove();
    this.analysis.splice(index, 1);
    this.notify();
  },

  getAnalysis(id) {
    return this.analysis.find((analysis) => analysis.id === id);
  },

  toggleAnalysis(id, visible) {
    const analysis = this.getAnalysis(id);
    if (!analysis || !analysis.layer) return;
    
    if (visible) {
      analysis.layer.addTo(getMap());
    } else {
      analysis.layer.remove();
    }

    analysis.visible = visible;
    this.notify();
  },

  clearAll() {
    this.analysis.forEach((analysis) => {
      if (analysis.layer) analysis.layer.remove();
      if (analysis.marker) analysis.marker.remove();
    });

    this.analysis = [];
    this.notify();
  }
};
