import { useState } from 'react'

// Mirrors backend/app/services/scoring.py in the Pramaan repository.
const checks = [
  { id: 'format', label: 'PAN format', weight: 3, critical: true },
  { id: 'holder', label: 'Holder type character', weight: 1, critical: false },
  { id: 'dob', label: 'Plausible date of birth', weight: 1, critical: false },
  { id: 'name', label: 'Name matches reference', weight: 1, critical: false },
]

const decisions = {
  verified: { label: 'Verified', style: 'bg-orange text-black' },
  review: { label: 'Needs review', style: 'bg-white text-black' },
  rejected: { label: 'Rejected', style: 'bg-black text-white' },
}

function ScoreExplorer() {
  const [confidence, setConfidence] = useState(92)
  const [failed, setFailed] = useState<string[]>([])

  const total = checks.reduce((sum, c) => sum + c.weight, 0)
  const passed = checks.reduce((sum, c) => sum + (failed.includes(c.id) ? 0 : c.weight), 0)
  const score = 0.4 * (confidence / 100) + 0.6 * (passed / total)
  const criticalFailed = checks.some((c) => c.critical && failed.includes(c.id))

  let result = decisions.review
  if (criticalFailed || score < 0.6) result = decisions.rejected
  else if (score >= 0.85 && failed.length === 0) result = decisions.verified

  const toggle = (id: string) =>
    setFailed((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))

  return (
    <div className="grid border border-black lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="p-6 sm:p-8">
        <label htmlFor="confidence" className="flex justify-between gap-4 font-medium">
          Average field confidence from the model
          <span className="tabular-nums">{confidence}%</span>
        </label>
        <input
          id="confidence"
          type="range"
          min="0"
          max="100"
          value={confidence}
          onChange={(e) => setConfidence(Number(e.target.value))}
          className="mt-3 h-6 w-full accent-orange"
        />
        <fieldset className="mt-7">
          <legend className="font-medium">Checks that pass</legend>
          <ul className="mt-2">
            {checks.map((c) => (
              <li key={c.id} className="border-b border-line last:border-0">
                <label className="flex cursor-pointer items-center gap-3 py-3">
                  <input
                    type="checkbox"
                    checked={!failed.includes(c.id)}
                    onChange={() => toggle(c.id)}
                    className="size-5 accent-orange"
                  />
                  {c.label}
                  <span className="ml-auto text-sm text-soft">Weight {c.weight}</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      </div>
      <div
        aria-live="polite"
        className={`flex flex-col justify-end border-t border-black p-6 sm:p-8 lg:border-t-0 lg:border-l ${result.style}`}
      >
        <p className="text-5xl font-semibold tabular-nums">{score.toFixed(3)}</p>
        <p className="mt-2 text-xl font-semibold">{result.label}</p>
      </div>
    </div>
  )
}

export default ScoreExplorer
