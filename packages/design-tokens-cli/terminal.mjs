/**
 * Terminal prompts: the same select, checkbox and input prompts that release-it
 * uses (@inquirer/prompts). Arrows move, Enter selects in a list, space toggles
 * in a multi-select list.
 * @module design-tokens-cli/terminal
 */
import { checkbox, input, select } from '@inquirer/prompts'

/**
 * @typedef {{ value: string, label: string, hint?: string }} Option
 */

/**
 * Turns a Ctrl+C into a plain error, so the CLI prints "Cancelled" like any
 * other failure.
 * @template T
 * @param {Promise<T>} prompt
 * @returns {Promise<T>}
 */
const cancellable = async (prompt) => {
  try {
    return await prompt
  } catch (error) {
    if (error?.name === 'ExitPromptError')
      throw new Error('Cancelled', { cause: error })
    throw error
  }
}

/**
 * The prompts of the CLI for a terminal: a single-choice list, a multi-choice
 * list and a line of text. Each prompt gives the terminal back when it ends.
 * @param {{ input?: NodeJS.ReadStream, output?: NodeJS.WriteStream }} [streams]
 * @returns {import('./generator.mjs').Io}
 */
export const createTerminalIo = ({
  input: stdin = process.stdin,
  output = process.stdout,
} = {}) => {
  const context = { input: stdin, output }
  return {
    ask: (message) => cancellable(input({ message }, context)),
    select: ({ message, options, initial = 0 }) =>
      cancellable(
        select(
          {
            message,
            default: options[initial]?.value,
            choices: options.map((option) => ({
              name: option.label,
              value: option.value,
              description: option.hint,
            })),
          },
          context,
        ),
      ),
    multiselect: ({ message, options, checked = true }) =>
      cancellable(
        checkbox(
          {
            message,
            choices: options.map((option) => ({
              name: option.label,
              value: option.value,
              checked,
            })),
          },
          context,
        ),
      ),
    log: (message) => output.write(`${message}\n`),
  }
}
