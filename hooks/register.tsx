// My Theme, a Backdrop theme for Claude Desktop. Installing changes nothing: run /my-theme to turn the backdrop on and
// /my-theme off to clear it. The choice is kept, so the next session starts the way you left it.
//
// This module only draws. It registers one command, keeps one value (on or off) in its own store, sets the
// backdrop, and draws the scene from scene.ts when Claude Desktop asks for it.
import type { Register } from 'claude-code'

import { SCENE } from './scene'

const ID = 'my-theme'
const TITLE = "My Theme"
const ALT = "A soft glow and slow mist, in dither"
// The backdrop is named, not carried: the engine keeps the name (as `scene` on newer engines, `id` on older ones)
// and asks this module to draw it through ui.render. Both names are given. glass is the frosted veil over the
// scene, under the chat: blur in pixels, a tint colour and its opacity from 0 to 1.
const LOOK = { backdrop: { scene: ID, id: ID, glass: { blur: 20, tint: '#05070A', opacity: 0.56 } } }

const why = (error: unknown) => (error instanceof Error ? error.message : String(error))

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      await $.command.register({ name: ID, description: `Turn on the ${TITLE} backdrop. /${ID} off clears it.` })
      if ((await $.store.get(ID)) === 'on') await $.theme.set(LOOK)
    } catch (error) {
      await $.ui.log(`${TITLE} could not start: ${why(error)}`, { to: 'debug' })
    }
    return next(e)
  })

  // The command name here must be a plain string, not the ID constant: the engine reads it from the source before
  // running anything, and a constant leaves the command unanswered.
  on('command.run', { command: 'my-theme' }, async ($, e) => {
    try {
      if (e.args.trim().toLowerCase() === 'off') {
        await $.store.set(ID, 'off')
        await $.theme.clear()
        return { text: `${TITLE} is off.` }
      }
      await $.store.set(ID, 'on')
      const set = await $.theme.set(LOOK)
      return { text: set?.isDrawn === false ? `${TITLE} is on. It shows in Claude Desktop.` : `${TITLE} is on.` }
    } catch (error) {
      return { text: `${TITLE} could not be applied: ${why(error)}` }
    }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    // Draw only our own scene, and only in the desktop app.
    // Older engines pass the name as `id`, newer ones as `scene`.
    const props: { scene?: unknown; id?: unknown; plugin?: unknown } = e.props
    const name = typeof props.scene === 'string' ? props.scene : props.id
    if (e.surface !== 'desktop' || props.plugin !== ID || name !== ID) return next(e)
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt={ALT} />
  })
}
