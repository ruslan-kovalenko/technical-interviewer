import type { StrengthsWeaknesses } from '../../types/question';

type ResultsProps = {
  results: StrengthsWeaknesses;
};

function Results({ results }: ResultsProps) {
  return (
    <div className="card bg-[#183c4f]">
      <h5 className="mb-4 text-lg font-semibold">Interview results</h5>

      <section className="mb-6">
        <h6 className="mb-2 font-medium text-emerald-300">Strengths</h6>
        {results.strengths.topics.length === 0 ? (
          <p className="text-slate-400">No strengths recorded yet.</p>
        ) : (
          <ul className="space-y-1">
            {results.strengths.topics.map(({ topic, averageScore }) => (
              <li key={topic}>
                {topic}: {averageScore ?? '—'}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h6 className="mb-2 font-medium text-amber-300">Weaknesses</h6>
        {results.weaknesses.topics.length === 0 ? (
          <p className="text-slate-400">No weaknesses recorded yet.</p>
        ) : (
          <ul className="space-y-1">
            {results.weaknesses.topics.map(({ topic, averageScore }) => (
              <li key={topic}>
                {topic}: {averageScore ?? '—'}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default Results;
