import { useCallback, useMemo, useReducer } from 'react'
import type { JourneySpikeEntryId } from '../data/journeySpikeEntries'

export type JourneySpikeRenderPreference = 'auto' | 'webgl' | 'fallback'

type JourneySpikeState = {
  renderPreference: JourneySpikeRenderPreference
  webglFailed: boolean
  previewId: JourneySpikeEntryId | null
  hoveredId: JourneySpikeEntryId | null
  focusedId: JourneySpikeEntryId | null
  selectedId: JourneySpikeEntryId | null
  modalOpen: boolean
  activeMediaIndex: number
  resetToken: number
}

type JourneySpikeAction =
  | { type: 'set-render-preference'; value: JourneySpikeRenderPreference }
  | { type: 'webgl-failed' }
  | { type: 'set-preview'; id: JourneySpikeEntryId | null }
  | { type: 'set-hovered'; id: JourneySpikeEntryId | null }
  | { type: 'set-focused'; id: JourneySpikeEntryId | null }
  | { type: 'select'; id: JourneySpikeEntryId }
  | { type: 'open'; id: JourneySpikeEntryId }
  | { type: 'close' }
  | { type: 'set-media'; index: number }
  | { type: 'reset-view' }

const initialState: JourneySpikeState = {
  renderPreference: 'auto',
  webglFailed: false,
  previewId: null,
  hoveredId: null,
  focusedId: null,
  selectedId: null,
  modalOpen: false,
  activeMediaIndex: 0,
  resetToken: 0,
}

function reducer(state: JourneySpikeState, action: JourneySpikeAction): JourneySpikeState {
  switch (action.type) {
    case 'set-render-preference':
      return {
        ...state,
        renderPreference: action.value,
        webglFailed: action.value === 'webgl' ? false : state.webglFailed,
        previewId: null,
      }
    case 'webgl-failed':
      return { ...state, webglFailed: true, renderPreference: 'fallback', previewId: null }
    case 'set-preview':
      return { ...state, previewId: action.id }
    case 'set-hovered':
      return { ...state, hoveredId: action.id }
    case 'set-focused':
      return { ...state, focusedId: action.id }
    case 'select':
      return { ...state, selectedId: action.id, previewId: action.id }
    case 'open':
      return {
        ...state,
        selectedId: action.id,
        previewId: null,
        modalOpen: true,
        activeMediaIndex: 0,
      }
    case 'close':
      return { ...state, modalOpen: false }
    case 'set-media':
      return { ...state, activeMediaIndex: action.index }
    case 'reset-view':
      return { ...state, resetToken: state.resetToken + 1 }
    default:
      return state
  }
}

export default function useJourneySpikeState() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const actions = useMemo(() => ({
    setRenderPreference: (value: JourneySpikeRenderPreference) => dispatch({ type: 'set-render-preference', value }),
    failWebGL: () => dispatch({ type: 'webgl-failed' }),
    setPreview: (id: JourneySpikeEntryId | null) => dispatch({ type: 'set-preview', id }),
    setHovered: (id: JourneySpikeEntryId | null) => dispatch({ type: 'set-hovered', id }),
    setFocused: (id: JourneySpikeEntryId | null) => dispatch({ type: 'set-focused', id }),
    select: (id: JourneySpikeEntryId) => dispatch({ type: 'select', id }),
    open: (id: JourneySpikeEntryId) => dispatch({ type: 'open', id }),
    close: () => dispatch({ type: 'close' }),
    setMedia: (index: number) => dispatch({ type: 'set-media', index }),
    resetView: () => dispatch({ type: 'reset-view' }),
  }), [])

  const closePreview = useCallback((id: JourneySpikeEntryId) => {
    if (state.previewId === id) actions.setPreview(null)
  }, [actions, state.previewId])

  return { state, actions, closePreview }
}
