// Types
export * from './types';

// Prompts
export * from './prompts/content';
export * from './prompts/code';

// Agents
export * from './agents/content-creator';
export * from './agents/code-assistant';

// Utilities
export const validatePromptTemplate = (template: any): boolean => {
  const required = ['id', 'name', 'description', 'template', 'variables', 'category'];
  return required.every(field => field in template);
};

export const interpolateTemplate = (
  template: string,
  variables: Record<string, any>
): string => {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return variables[key] !== undefined ? String(variables[key]) : match;
  });
};

export const getAgentById = (id: string) => {
  // In a real implementation, this would fetch from a database or registry
  const agents = [contentCreatorAgent, codeAssistantAgent];
  return agents.find(agent => agent.id === id);
};

export const getPromptsByCategory = (category: string) => {
  // In a real implementation, this would fetch from a database or registry
  const allPrompts = [
    blogPostPrompt,
    socialMediaPrompt,
    codeReviewPrompt,
    codeGeneratorPrompt,
    debuggingPrompt,
  ];
  return allPrompts.filter(prompt => prompt.category === category);
};