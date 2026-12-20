import { Plugin } from "@opencode/plugin"
import { readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { mkdir } from "node:fs/promises"

type State = {
  activeModule?: number
  maxUnlockedModule?: number
  completedModules?: number[]
  tasksComplete?: boolean
  maintenance?: boolean
  updatedAt?: string
  currentModule?: number
}

type Normalized = State & {
  activeModule: number
  maxUnlockedModule: number
  completedModules: number[]
  tasksComplete: boolean
}

function normalize(raw: State): Normalized {
  const active = raw.activeModule ?? raw.currentModule ?? 1
  const max = Math.max(raw.maxUnlockedModule ?? raw.currentModule ?? active, active)
  return {
    ...raw,
    activeModule: active,
    maxUnlockedModule: max,
    completedModules: raw.completedModules ?? [],
    tasksComplete: Boolean(raw.tasksComplete),
  }
}

export default Plugin.define({
  id: "module-navigation",
  async setup(ctx) {
    const statePath = join(ctx.location.directory, ".study", "state.json")
    const legacyPath = join(ctx.location.directory, ".opencode", "module-gate.json")

    async function readState(): Promise<State | null> {
      try {
        return JSON.parse(await readFile(statePath, "utf8")) as State
      } catch {
        return null
      }
    }

    async function writeState(state: Normalized) {
      const updated = { ...state, updatedAt: new Date().toISOString().slice(0, 10) }
      await mkdir(dirname(statePath), { recursive: true })
      await writeFile(statePath, JSON.stringify(updated, null, 2) + "\n", "utf8")
      const legacy = {
        ...updated,
        currentModule: updated.maxUnlockedModule,
      }
      await mkdir(dirname(legacyPath), { recursive: true })
      await writeFile(legacyPath, JSON.stringify(legacy, null, 2) + "\n", "utf8")
    }

    await ctx.tool.transform((editor) => {
      editor.add({
        name: "switch_module",
        description:
          "Switch the active learning module (1-8) after explicit user approval. " +
          "Allows any module order; warns about unfinished modules and never marks skipped modules complete.",
        input: {
          type: "object",
          properties: {
            module: {
              type: "number",
              minimum: 1,
              maximum: 8,
              description: "Target module number 1..8",
            },
          },
          required: ["module"],
          additionalProperties: false,
        },
        execute: async (input, context) => {
          const target = Number((input as { module?: number }).module)
          if (!Number.isInteger(target) || target < 1 || target > 8) {
            throw new Error("module must be an integer from 1 to 8")
          }

          const raw = await readState()
          if (!raw) {
            throw new Error("Study state not found; run scripts/study status first.")
          }
          const state = normalize(raw)
          if (state.maintenance) {
            throw new Error("Framework maintenance is active; finish maintenance before switching modules.")
          }

          const skipped = Array.from({ length: Math.max(0, target - 1) }, (_, i) => i + 1).filter(
            (n) => !state.completedModules.includes(n)
          )

          await ctx.permission.assert({
            sessionID: context.sessionID,
            agent: context.agent,
            source: { type: "tool", messageID: context.messageID, id: context.id },
            action: "module.switch",
            resources: [`module:${target}`],
            save: [],
            metadata: {
              targetModule: target,
              currentActive: state.activeModule,
              maxUnlocked: state.maxUnlockedModule,
              skippedModules: skipped,
            },
          })

          const updated: Normalized = {
            ...state,
            activeModule: target,
            maxUnlockedModule: Math.max(state.maxUnlockedModule, target),
            tasksComplete: state.completedModules.includes(target),
          }
          await writeState(updated)

          const warning =
            skipped.length > 0
              ? ` Warning: earlier modules ${skipped.join(", ")} are not closed and are not marked completed.`
              : ""

          return {
            content:
              `Active module: ${target}. Max unlocked: ${updated.maxUnlockedModule}.` +
              ` Completed: ${updated.completedModules.join(", ") || "none"}.` +
              warning,
          }
        },
      })
    })

    await ctx.session.hook("prompt", async (event) => {
      const raw = await readState()
      if (!raw) return
      const state = normalize(raw)

      const text = event.prompt.text
        .replace(/^\[MODULE GUARD\][^\n]*\n\n/m, "")
        .replace(/^\[MODULES\][^\n]*\n\n/m, "")
      const tasks = state.tasksComplete
        ? "Active module tasks are complete."
        : "Active module tasks are not complete."
      const reminder =
        `[MODULES] Active module: ${state.activeModule}. Max unlocked: ${state.maxUnlockedModule}. ` +
        `${tasks} Switch only at the user's request via the module-navigation skill ` +
        `(adapter tool or scripts/study).\n\n`
      event.prompt.text = reminder + text
    })
  },
})
