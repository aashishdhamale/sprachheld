/**
 * Keeps one broken screen from taking the whole app down. Without it, any
 * render error leaves a blank page — and progress is safe in localStorage, so
 * the learner only needs a way back.
 */

import { Component } from 'react'
import { href } from '../lib/router.js'

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="empty" role="alert">
        <div className="empty-icon">🛠️</div>
        <div className="bold">Da ist etwas schiefgegangen</div>
        <p className="small dim">This screen hit an error. Your progress is saved — nothing is lost.</p>
        <div className="row-wrap" style={{ justifyContent: 'center', marginTop: 'var(--s4)' }}>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload
          </button>
          <a className="btn" href={href('/')}>
            Back home
          </a>
        </div>
        <p className="tiny dim" style={{ marginTop: 'var(--s4)' }}>{String(this.state.error?.message || this.state.error)}</p>
      </div>
    )
  }
}
