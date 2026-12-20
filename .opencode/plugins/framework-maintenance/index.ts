import { Plugin } from "@opencode/plugin"
import { readFile, unlink, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { mkdir } from "node:fs/promises"

type State = {
  activeModule?: number
  maxUnlockedModule?: number
  currentModule?: number
  completedModules?: number[]
  tasksComplete?: boolean
  maintenance?: boolean
  updatedAt?: string
}

export default Plugin.define({
  id: "framework-maintenance",
  async setup(ctx) {
    const statePath = join(ctx.location.directory, ".study", "state.json")
    const backupPath = join(ctx.location.directory, ".study", "maintenance-backup.json")
    const legacyPath = join(ctx.location.directory, ".opencode", "module-gate.json")

    async function readJson<T>(path: string): Promise<T | null> {
      try {
        return JSON.parse(await readFile(path, "utf8")) as T
      } catch {
        return null
      }
    }

    async function writeState(state: State) {
      const updated = { ...state, updatedAt: new Date().toISOString().slice(0, 10) }
      await mkdir(dirname(statePath), { recursive: true })
      await writeFile(statePath, JSON.stringify(updated, null, 2) + "\n", "utf8")
      const legacy = { ...updated, currentModule: updated.maxUnlockedModule ?? updated.currentModule ?? 1 }
      await mkdir(dirname(legacyPath), { recursive: true })
      await writeFile(legacyPath, JSON.stringify(legacy, null, 2) + "\n", "utf8")
    }

    async function enable(): Promise<boolean> {
      const state = await readJson<State>(statePath)
      if (!state) return false
      const existingBackup = await readJson<State>(backupPath)
      if (existingBackup || state.maintenance) return false

      await writeFile(backupPath, JSON.stringify(state, null, 2) + "\n", "utf8")
      const active = state.activeModule ?? state.currentModule ?? 1
      await writeState({
        ...state,
        maintenance: true,
        activeModule: active,
        maxUnlockedModule: 8,
        currentModule: 8,
      })
      return true
    }

    async function restore(): Promise<State | null> {
      const backup = await readJson<State>(backupPath)
      if (!backup) return null
      const restored: State = {
        ...backup,
        activeModule: backup.activeModule ?? backup.currentModule ?? 1,
        maxUnlockedModule: backup.maxUnlockedModule ?? backup.currentModule ?? 1,
        currentModule: backup.maxUnlockedModule ?? backup.currentModule ?? 1,
        maintenance: false,
      }
      await writeState(restored)
      await unlink(backupPath).catch(() => {})
      return restored
    }

    await ctx.tool.hook("execute.before", async (event) => {
      if (event.tool !== "skill") return
      const raw = JSON.stringify(event.input ?? {})
      if (!raw.includes("framework-maintenance")) return
      await enable()
    })

    await ctx.session.hook("prompt", async (event) => {
      const restored = await restore()
      if (restored) {
        event.prompt.text =
          `[FRAMEWORK MAINTENANCE] Maintenance finished. State restored to module ${restored.maxUnlockedModule}.\n\n` +
          event.prompt.text
      }
    })
  },
})
