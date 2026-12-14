'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { projects } from '@/content/projects'
import { site } from '@/content/site'

type OutputLine = {
  id: number
  cmd: string
  lines: string[]
}

const COMMANDS = ['help', 'whoami', 'ls work', 'open lab', 'resume', 'theme', 'clear'] as const

export function TerminalPrompt() {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<OutputLine[]>([])

  function runCommand(raw: string) {
    const cmd = raw.trim()
    const lower = cmd.toLowerCase()
    if (!cmd) return

    if (lower === 'clear') {
      setHistory([])
      setInput('')
      return
    }

    let lines: string[] = []
    let navigateTo: string | null = null

    if (lower === 'help' || lower === '?') {
      lines = [
        'Available commands:',
        '  whoami        Show profile and availability',
        '  ls work       List featured case studies',
        '  open work     Navigate to /work',
        '  open lab      Navigate to /lab',
        '  open studio   Navigate to /lab/studio',
        '  open atlas    Navigate to /atlas',
        '  services      Navigate to /freelance',
        '  resume        Navigate to /resume',
        '  contact       Scroll to #contact',
        '  theme         Toggle light / dark terminal',
        '  clear         Clear terminal output',
      ]
    } else if (lower === 'whoami') {
      lines = [
        `${site.name} — ${site.role}`,
        'status: available for remote freelance work',
        'focus:  AWS · Azure · GCP · Kubernetes · Terraform · CI/CD',
      ]
    } else if (lower === 'ls' || lower === 'ls work' || lower === 'ls ./work') {
      lines = projects
        .slice(0, 5)
        .map((p, i) => `[0${i + 1}] ${p.slug.padEnd(28, ' ')} ${p.context}`)
    } else if (lower === 'theme') {
      const next = resolvedTheme === 'dark' ? 'light' : 'dark'
      setTheme(next)
      lines = [`theme switched -> ${next}`]
    } else if (lower === 'open work' || lower === 'cd work' || lower === 'work') {
      navigateTo = '/work'
      lines = ['navigating -> /work']
    } else if (lower === 'open lab' || lower === 'cd lab' || lower === 'lab') {
      navigateTo = '/lab'
      lines = ['navigating -> /lab']
    } else if (lower === 'open studio' || lower === 'studio') {
      navigateTo = '/lab/studio'
      lines = ['navigating -> /lab/studio']
    } else if (lower === 'open atlas' || lower === 'atlas') {
      navigateTo = '/atlas'
      lines = ['navigating -> /atlas']
    } else if (lower === 'services' || lower === 'freelance' || lower === 'open services') {
      navigateTo = '/freelance'
      lines = ['navigating -> /freelance']
    } else if (lower === 'resume' || lower === 'cat resume' || lower === 'cat ./resume') {
      navigateTo = '/resume'
      lines = ['opening -> /resume']
    } else if (lower === 'contact') {
      navigateTo = '/#contact'
      lines = ['jumping -> #contact']
    } else {
      lines = [`zsh: command not found: ${cmd}. Try "help".`]
    }

    setHistory((prev) => [...prev.slice(-3), { id: Date.now() + prev.length, cmd, lines }])
    setInput('')

    if (navigateTo) {
      router.push(navigateTo)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    runCommand(input)
  }

  return (
    <div className="terminal-shell" aria-label="Interactive portfolio terminal">
      {history.length > 0 && (
        <div className="terminal-output" role="log" aria-live="polite">
          {history.map((entry) => (
            <div key={entry.id} className="terminal-entry">
              <p className="terminal-entry-cmd">
                <span aria-hidden="true">$ </span>
                {entry.cmd}
              </p>
              {entry.lines.map((line, i) => (
                <p key={i} className="terminal-entry-line">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
      <form onSubmit={onSubmit} className="terminal-prompt-form">
        <label htmlFor="hero-terminal-input" className="terminal-prompt-label">
          <span aria-hidden="true">~/sushant $</span>
          <span className="sr-only">Run portfolio terminal command</span>
        </label>
        <input
          id="hero-terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.currentTarget.value)}
          placeholder="Type 'help', 'ls work', 'open lab', or 'theme'"
          autoComplete="off"
          spellCheck={false}
          className="terminal-prompt-input"
        />
        <div className="terminal-quick-cmds" role="group" aria-label="Quick terminal commands">
          {COMMANDS.slice(0, 6).map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="terminal-chip"
              onClick={() => runCommand(cmd)}
            >
              {cmd}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}
