import { Plugin } from "@opencode/plugin"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

type Gate = {
  currentModule: number
  tasksComplete: boolean
  completedModules?: number[]
}

function moduleNumber(path: string): number | null {
  const match = path.match(/(?:^|\/)modules\/(\d{2})(?:[-_])/)
  return match ? Number(match[1]) : null
}

function isProtectedPath(path: string): boolean {
  return (
    path.includes(".opencode/module-gate.json") ||
    path.includes(".opencode/plugins/module-guard")
  )
}

export default Plugin.define({
  id: "module-guard",
  async setup(ctx) {
    const gatePath = join(ctx.location.directory, ".opencode", "module-gate.json")

    async function gate(): Promise<Gate> {
      try {
        return JSON.parse(await readFile(gatePath, "utf8")) as Gate
      } catch {
        // If the gate is missing, do not break the session.
        return { currentModule: 1, tasksComplete: true }
      }
    }

    await ctx.session.hook("prompt", async (event) => {
      const state = await gate()

      if (!state.tasksComplete) {
        event.prompt.text =
          `[MODULE GUARD] Текущий модуль: ${state.currentModule}. ` +
          `Задачи модуля не закрыты. Не начинай следующий модуль. ` +
          `Сначала закрой задачи, затем пользователь обновит .opencode/module-gate.json.\n\n` +
          event.prompt.text
      }
    })

    await ctx.tool.hook("execute.before", async (event) => {
      const state = await gate()

      if (event.tool !== "edit" && event.tool !== "write") return

      const input = event.input as Record<string, unknown> | undefined
      const path = typeof input?.path === "string" ? input.path : undefined
      if (!path) return

      if (isProtectedPath(path)) {
        throw new Error(
          "[MODULE GUARD] module-gate.json и сам guard-плагин меняет только пользователь."
        )
      }

      const module = moduleNumber(path)
      if (module !== null && module > state.currentModule) {
        throw new Error(
          `[MODULE GUARD] Модуль ${module} заблокирован. ` +
            `Сначала закрой задачи модуля ${state.currentModule}.`
        )
      }
    })

    await ctx.shell.hook("create.before", async (event) => {
      const state = await gate()

      if (
        event.command.includes(".opencode/module-gate.json") ||
        event.command.includes(".opencode/plugins/module-guard")
      ) {
        throw new Error(
          "[MODULE GUARD] Нельзя менять gate или guard через shell."
        )
      }

      for (const match of event.command.matchAll(/modules\/(\d{2})(?:[-_])/g)) {
        const module = Number(match[1])
        if (module > state.currentModule) {
          throw new Error(
            `[MODULE GUARD] Shell-команда затрагивает модуль ${module}, ` +
              `но разрешён только модуль ${state.currentModule}.`
          )
        }
      }
    })
  },
})
