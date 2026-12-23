import { useState, type FormEvent } from 'react';
import axios from 'axios';
import { useMutation } from '@tanstack/react-query';
import { buildAssessmentPayload } from './buildAssessmentPayload';
import {
  COMPETENCE_OPTIONS,
  FRAMEWORK_OPTIONS,
  LEVEL_OPTIONS,
} from './competenceOptions';
import { FormListbox } from '../../UI/FormListbox';
import {
  Competence as CompetenceEnum,
  type AssessmentPayload,
  type CompetenceFormValues,
} from '../../types/assessment';

type CompetenceProps = {
  email: string;
};

type CreateAssessmentDto = AssessmentPayload & { email: string };

type FormErrors = Partial<Record<keyof CompetenceFormValues, string>>;

const initialValues: CompetenceFormValues = {
  competence: '',
  level: '',
  framework: '',
};

function Competence({ email }: CompetenceProps) {
  const [form, setForm] = useState<CompetenceFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  const showFramework =
    form.competence !== '' && form.competence !== CompetenceEnum.Backend;

  const createAssessment = useMutation({
    mutationFn: async (payload: CreateAssessmentDto) => {
      const { data } = await axios.post('/api/assessment', payload);
      return data;
    },
  });

  const updateField = <K extends keyof CompetenceFormValues>(
    field: K,
    value: CompetenceFormValues[K],
  ) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };

      if (field === 'competence' && value === CompetenceEnum.Backend) {
        next.framework = '';
      }

      return next;
    });
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.competence) {
      nextErrors.competence = 'Please select a competence';
    }
    if (!form.level) {
      nextErrors.level = 'Please select your level';
    }
    if (showFramework && !form.framework) {
      nextErrors.framework = 'Please select a framework';
    }

    return nextErrors;
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const payload = buildAssessmentPayload(form);
    if (!payload) {
      return;
    }

    createAssessment.mutate({ ...payload, email });
  };

  return (
    <form onSubmit={onSubmit} className="my-4 w-full max-w-xs space-y-4">
      <FormListbox
        label="Competence"
        value={form.competence}
        onChange={(value) => updateField('competence', value)}
        options={COMPETENCE_OPTIONS}
        error={errors.competence}
        placeholder="Select competence"
      />

      <FormListbox
        label="Level"
        value={form.level}
        onChange={(value) => updateField('level', value)}
        options={LEVEL_OPTIONS}
        error={errors.level}
        placeholder="Select your level"
      />

      {showFramework && (
        <FormListbox
          label="Framework"
          value={form.framework}
          onChange={(value) => updateField('framework', value)}
          options={FRAMEWORK_OPTIONS}
          error={errors.framework}
          placeholder="Select framework"
        />
      )}

      <button
        type="submit"
        disabled={createAssessment.isPending}
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {createAssessment.isPending ? 'Starting...' : 'Start'}
      </button>

      {createAssessment.isError && (
        <p className="text-sm text-red-400">
          {axios.isAxiosError(createAssessment.error)
            ? (typeof createAssessment.error.response?.data?.message === 'string'
                ? createAssessment.error.response.data.message
                : createAssessment.error.message)
            : 'Failed to start assessment'}
        </p>
      )}
    </form>
  );
}

export default Competence;
