import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Assessment } from '../../types/assessment';
import {
  isInterviewQuestion,
  type InterviewProgress,
  type InterviewQuestion,
} from '../../types/question';
import axios from 'axios';
import { FormTextarea } from '../../UI/FormTextarea';
import Results from './Results';

type InterviewProps = {
  assessment: Assessment;
};

type AnswerDto = {
  assessmentId: number;
  questionIndex: number;
  topic: string;
  question: string;
  answer: string;
};

function Interview({ assessment }: InterviewProps) {
  const queryClient = useQueryClient();
  const questionQueryKey = ['question-answer', assessment.id] as const;
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState<string | undefined>();

  const {
    data: progress,
    isPending,
    isError,
    error: queryError,
  } = useQuery({
    queryKey: questionQueryKey,
    queryFn: async () => {
      const { data } = await axios.get('/api/question-answer', {
        params: { assessmentId: assessment.id },
      });
      return data as InterviewProgress;
    },
    enabled: !!assessment.id,
  });

  const sendAnswer = useMutation({
    mutationFn: async (payload: AnswerDto) => {
      const { data } = await axios.post('/api/question-answer', payload);
      return data as InterviewProgress;
    },
    onSuccess: (nextProgress) => {
      queryClient.setQueryData(questionQueryKey, nextProgress);
      setAnswer('');
      setError(undefined);
    },
  });

  const submitAnswer = (nextAnswer: string) => {
    if (!progress || !isInterviewQuestion(progress)) return;

    const { question, questionIndex, topic } = progress;
    sendAnswer.mutate({
      answer: nextAnswer,
      question,
      questionIndex,
      topic,
      assessmentId: assessment.id,
    });
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!answer.trim()) {
      setError('Please enter your answer');
      return;
    }

    submitAnswer(answer);
  };

  const onSkip = () => {
    setError(undefined);
    submitAnswer('');
  };

  if (isPending) {
    return <p>Loading question...</p>;
  }

  if (isError) {
    return (
      <p className="error">
        {queryError instanceof Error ? queryError.message : 'Failed to load question'}
      </p>
    );
  }

  if (!progress) {
    return null;
  }

  if (!isInterviewQuestion(progress)) {
    return <Results results={progress} />;
  }

  const currentQuestion: InterviewQuestion = progress;

  return (
    <div className="card relative bg-[#183c4f]">
      {sendAnswer.isPending && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[12px] bg-[#183c4f]/80">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-400 border-t-white" />
        </div>
      )}

      <h5 className="mb-2 text-lg font-semibold">
        <span>Topic: </span>
        <span>{currentQuestion.topic}</span>
      </h5>
      <p className="mb-5">
        <span>Question: </span>
        <span>{currentQuestion.question}</span>
      </p>

      <form onSubmit={onSubmit} className="space-y-4">
        <FormTextarea
          label="Answer"
          value={answer}
          onChange={(value) => {
            setAnswer(value);
            setError(undefined);
          }}
          error={error}
          placeholder="Type your answer..."
          rows={6}
          disabled={sendAnswer.isPending}
        />

        <div className="flex justify-end gap-3">
          <button
            type="submit"
            disabled={sendAnswer.isPending}
            className="w-1/3 cursor-pointer rounded-lg border border-[#5898a2] bg-[#4c848d] px-4 py-2 font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sendAnswer.isPending ? 'Sending...' : 'Send'}
          </button>
          <button
            type="button"
            onClick={onSkip}
            disabled={sendAnswer.isPending}
            className="w-1/3 cursor-pointer rounded-lg border border-slate-500 bg-transparent px-4 py-2 font-medium text-slate-200 transition disabled:cursor-not-allowed disabled:opacity-60"
          >
            Skip
          </button>
        </div>
      </form>
    </div>
  );
}

export default Interview;
