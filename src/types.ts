export type Framework = {
  id: string;
  name: string;
  description: string;
};

export type Library = {
  id: string;
  name: string;
  frameworkId: string;
  isStandard: boolean;
  steps: Step[];
};

export type Step = {
  id: string;
  name: string;
  description: string;
  category: string;
  parameters: Parameter[];
  code: {
    java?: string;
    typescript?: string;
    cucumber?: string;
  };
};

export type Parameter = {
  id: string;
  name: string;
  type: 'string' | 'number' | 'boolean' | 'selector';
  defaultValue?: string | number | boolean;
  required: boolean;
};

export type TestStep = {
  id: string;
  stepId: string;
  stepName: string;
  parameters: Record<string, any>;
};

export type OutputLanguage = 'java' | 'typescript' | 'cucumber';

