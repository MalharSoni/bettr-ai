import { PromptTemplate } from '../types';

export const codeReviewPrompt: PromptTemplate = {
  id: 'code-reviewer',
  name: 'Code Reviewer',
  description: 'Reviews code for best practices, bugs, and improvements',
  template: `Review the following {{language}} code for:

1. Code quality and best practices
2. Potential bugs or issues
3. Performance improvements
4. Security considerations
5. Maintainability and readability

{{#if focusAreas}}
Focus specifically on: {{focusAreas}}
{{/if}}

Code to review:
\`\`\`{{language}}
{{code}}
\`\`\`

{{#if context}}
Additional context: {{context}}
{{/if}}

Provide:
- Overall assessment
- Specific issues found
- Recommendations for improvement
- Suggested refactored code (if needed)`,
  variables: [
    {
      name: 'language',
      type: 'string',
      description: 'Programming language',
      required: true,
      options: ['javascript', 'typescript', 'python', 'java', 'go', 'rust', 'php', 'ruby'],
    },
    {
      name: 'code',
      type: 'string',
      description: 'Code to review',
      required: true,
    },
    {
      name: 'focusAreas',
      type: 'string',
      description: 'Specific areas to focus on (comma-separated)',
      required: false,
    },
    {
      name: 'context',
      type: 'string',
      description: 'Additional context about the code',
      required: false,
    },
  ],
  category: 'code',
  tags: ['code-review', 'best-practices', 'debugging'],
  model: 'claude-3-opus',
  temperature: 0.3,
  maxTokens: 3000,
};

export const codeGeneratorPrompt: PromptTemplate = {
  id: 'code-generator',
  name: 'Code Generator',
  description: 'Generates code based on requirements and specifications',
  template: `Generate {{language}} code for the following requirement:

Requirement: {{requirement}}

{{#if framework}}
Framework/Library: {{framework}}
{{/if}}

{{#if style}}
Code style: {{style}}
{{/if}}

Specifications:
- {{#each specifications}}
  - {{this}}
{{/each}}

{{#if includeTests}}
Include unit tests
{{/if}}

{{#if includeComments}}
Include detailed comments explaining the code
{{/if}}

{{#if constraints}}
Constraints: {{constraints}}
{{/if}}

Provide clean, well-structured code that follows best practices.`,
  variables: [
    {
      name: 'language',
      type: 'string',
      description: 'Programming language',
      required: true,
      options: ['javascript', 'typescript', 'python', 'java', 'go', 'rust', 'php', 'ruby'],
    },
    {
      name: 'requirement',
      type: 'string',
      description: 'What the code should do',
      required: true,
    },
    {
      name: 'framework',
      type: 'string',
      description: 'Framework or library to use',
      required: false,
    },
    {
      name: 'style',
      type: 'string',
      description: 'Code style preference',
      required: false,
      options: ['functional', 'object-oriented', 'procedural', 'declarative'],
    },
    {
      name: 'specifications',
      type: 'array',
      description: 'Detailed specifications (array of strings)',
      required: false,
    },
    {
      name: 'includeTests',
      type: 'boolean',
      description: 'Include unit tests',
      required: false,
      defaultValue: true,
    },
    {
      name: 'includeComments',
      type: 'boolean',
      description: 'Include detailed comments',
      required: false,
      defaultValue: true,
    },
    {
      name: 'constraints',
      type: 'string',
      description: 'Any constraints or limitations',
      required: false,
    },
  ],
  category: 'code',
  tags: ['code-generation', 'development', 'programming'],
  model: 'claude-3-opus',
  temperature: 0.4,
  maxTokens: 4000,
};

export const debuggingPrompt: PromptTemplate = {
  id: 'debugging-assistant',
  name: 'Debugging Assistant',
  description: 'Helps debug code issues and find solutions',
  template: `Help debug the following {{language}} code issue:

Problem description: {{problem}}

{{#if errorMessage}}
Error message:
\`\`\`
{{errorMessage}}
\`\`\`
{{/if}}

Code:
\`\`\`{{language}}
{{code}}
\`\`\`

{{#if expectedBehavior}}
Expected behavior: {{expectedBehavior}}
{{/if}}

{{#if actualBehavior}}
Actual behavior: {{actualBehavior}}
{{/if}}

{{#if environment}}
Environment details: {{environment}}
{{/if}}

Please provide:
1. Analysis of the issue
2. Root cause identification
3. Step-by-step solution
4. Fixed code
5. Prevention tips for similar issues`,
  variables: [
    {
      name: 'language',
      type: 'string',
      description: 'Programming language',
      required: true,
    },
    {
      name: 'problem',
      type: 'string',
      description: 'Description of the problem',
      required: true,
    },
    {
      name: 'code',
      type: 'string',
      description: 'Code that has the issue',
      required: true,
    },
    {
      name: 'errorMessage',
      type: 'string',
      description: 'Error message or stack trace',
      required: false,
    },
    {
      name: 'expectedBehavior',
      type: 'string',
      description: 'What should happen',
      required: false,
    },
    {
      name: 'actualBehavior',
      type: 'string',
      description: 'What actually happens',
      required: false,
    },
    {
      name: 'environment',
      type: 'string',
      description: 'Environment details (OS, versions, etc.)',
      required: false,
    },
  ],
  category: 'code',
  tags: ['debugging', 'troubleshooting', 'problem-solving'],
  model: 'claude-3-opus',
  temperature: 0.3,
  maxTokens: 3000,
};