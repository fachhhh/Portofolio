import { useMemo, useReducer } from 'react'
import { journeyMapEntries } from '../data/journeyMapEntries'
import type {
  JourneyMapCategoryFilter,
  JourneyMapInteractionState,
  JourneyMapRenderMode,
  JourneyMapTriggerType,
} from '../types/journeyMap'

type JourneyMapInteractionAction =
  | { type: 'hover'; id: string | null }
  | { type: 'focus'; id: string | null }
  | { type: 'select'; id: string | null }
  | { type: 'mobile-preview'; id: string | null }
  | { type: 'open-modal'; id: string; triggerType: JourneyMapTriggerType }
  | { type: 'close-modal' }
  | { type: 'set-media'; index: number }
  | { type: 'set-category'; category: JourneyMapCategoryFilter; visibleIds: string[] }
  | { type: 'set-render-mode'; mode: JourneyMapRenderMode }
  | { type: 'webgl-failure' }
  | { type: 'clear-previews' }
  | { type: 'reset-view' }

const initialState: JourneyMapInteractionState = {
  hoveredEntryId: null,
  focusedEntryId: null,
  selectedEntryId: null,
  activeCategory: 'all',
  activeMediaIndex: 0,
  modalOpen: false,
  mobilePreviewEntryId: null,
  renderMode: 'webgl',
  webglFailed: false,
  resetToken: 0,
  lastTriggerType: null,
}

function reducer(state: JourneyMapInteractionState, action: JourneyMapInteractionAction): JourneyMapInteractionState {
  switch (action.type) {
    case 'hover':
      return state.modalOpen ? state : { ...state, hoveredEntryId: action.id }
    case 'focus':
      return state.modalOpen ? state : { ...state, focusedEntryId: action.id }
    case 'select':
      return { ...state, selectedEntryId: action.id, activeMediaIndex: action.id === state.selectedEntryId ? state.activeMediaIndex : 0 }
    case 'mobile-preview':
      return state.modalOpen ? state : { ...state, selectedEntryId: action.id ?? state.selectedEntryId, mobilePreviewEntryId: action.id, hoveredEntryId: null, focusedEntryId: null }
    case 'open-modal':
      return {
        ...state,
        selectedEntryId: action.id,
        activeMediaIndex: action.id === state.selectedEntryId ? state.activeMediaIndex : 0,
        modalOpen: true,
        mobilePreviewEntryId: null,
        hoveredEntryId: null,
        focusedEntryId: null,
        lastTriggerType: action.triggerType,
      }
    case 'close-modal':
      return { ...state, modalOpen: false }
    case 'set-media':
      return { ...state, activeMediaIndex: Math.max(0, Math.min(3, action.index)) }
    case 'set-category': {
      if (state.modalOpen) return state
      const isVisible = (id: string | null) => id === null || action.visibleIds.includes(id)
      return {
        ...state,
        activeCategory: action.category,
        hoveredEntryId: isVisible(state.hoveredEntryId) ? state.hoveredEntryId : null,
        focusedEntryId: isVisible(state.focusedEntryId) ? state.focusedEntryId : null,
        mobilePreviewEntryId: isVisible(state.mobilePreviewEntryId) ? state.mobilePreviewEntryId : null,
        selectedEntryId: isVisible(state.selectedEntryId) ? state.selectedEntryId : null,
        activeMediaIndex: isVisible(state.selectedEntryId) ? state.activeMediaIndex : 0,
      }
    }
    case 'set-render-mode':
      return { ...state, renderMode: action.mode, webglFailed: false, hoveredEntryId: null, focusedEntryId: null, mobilePreviewEntryId: null }
    case 'webgl-failure':
      return { ...state, renderMode: 'fallback', webglFailed: true, hoveredEntryId: null, focusedEntryId: null, mobilePreviewEntryId: null }
    case 'clear-previews':
      return { ...state, hoveredEntryId: null, focusedEntryId: null, mobilePreviewEntryId: null }
    case 'reset-view':
      return { ...state, resetToken: state.resetToken + 1 }
  }
}

export default function useJourneyMapFoundationState() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const actions = useMemo(() => ({
    hover: (id: string | null) => dispatch({ type: 'hover', id }),
    focus: (id: string | null) => dispatch({ type: 'focus', id }),
    select: (id: string, locked = false, allowLocked = false) => {
      if (!locked || allowLocked) dispatch({ type: 'select', id })
    },
    clearSelection: () => dispatch({ type: 'select', id: null }),
    showMobilePreview: (id: string | null) => dispatch({ type: 'mobile-preview', id }),
    openModal: (id: string, triggerType: JourneyMapTriggerType) => {
      const entry = journeyMapEntries.find((candidate) => candidate.id === id)
      if (entry && entry.status !== 'locked') dispatch({ type: 'open-modal', id, triggerType })
    },
    closeModal: () => dispatch({ type: 'close-modal' }),
    setMedia: (index: number) => dispatch({ type: 'set-media', index }),
    setCategory: (category: JourneyMapCategoryFilter) => {
      const visibleIds = journeyMapEntries
        .filter((entry) => category === 'all' || entry.category === category)
        .map((entry) => entry.id)
      dispatch({ type: 'set-category', category, visibleIds })
    },
    setRenderMode: (mode: JourneyMapRenderMode) => dispatch({ type: 'set-render-mode', mode }),
    setRenderPreference: (mode: JourneyMapRenderMode) => dispatch({ type: 'set-render-mode', mode }),
    failWebGL: () => dispatch({ type: 'webgl-failure' }),
    clearPreviews: () => dispatch({ type: 'clear-previews' }),
    resetView: () => dispatch({ type: 'reset-view' }),
  }), [])

  return { state, actions }
}
