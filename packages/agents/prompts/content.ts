import { PromptTemplate } from '../types';

export const blogPostPrompt: PromptTemplate = {
  id: 'blog-post-writer',
  name: 'Blog Post Writer',
  description: 'Creates engaging blog posts on any topic with SEO optimization',
  template: `Write a comprehensive blog post about {{topic}}.

Requirements:
- Target audience: {{audience}}
- Tone: {{tone}}
- Word count: approximately {{wordCount}} words
- Include {{sectionCount}} main sections
- Add SEO-friendly headings
- Include a compelling introduction and conclusion

{{#if includeCallToAction}}
- End with a clear call-to-action
{{/if}}

{{#if keywords}}
Focus keywords to include: {{keywords}}
{{/if}}

Additional context: {{context}}`,
  variables: [
    {
      name: 'topic',
      type: 'string',
      description: 'The main topic of the blog post',
      required: true,
    },
    {
      name: 'audience',
      type: 'string',
      description: 'Target audience for the content',
      required: true,
      defaultValue: 'general readers',
    },
    {
      name: 'tone',
      type: 'string',
      description: 'Writing tone',
      required: true,
      options: ['professional', 'casual', 'friendly', 'authoritative', 'conversational'],
      defaultValue: 'professional',
    },
    {
      name: 'wordCount',
      type: 'number',
      description: 'Approximate word count',
      required: true,
      defaultValue: 1000,
    },
    {
      name: 'sectionCount',
      type: 'number',
      description: 'Number of main sections',
      required: true,
      defaultValue: 5,
    },
    {
      name: 'includeCallToAction',
      type: 'boolean',
      description: 'Include a call-to-action at the end',
      required: false,
      defaultValue: true,
    },
    {
      name: 'keywords',
      type: 'string',
      description: 'SEO keywords to include (comma-separated)',
      required: false,
    },
    {
      name: 'context',
      type: 'string',
      description: 'Additional context or requirements',
      required: false,
    },
  ],
  category: 'content',
  tags: ['blog', 'writing', 'seo', 'content-marketing'],
  model: 'claude-3-opus',
  temperature: 0.7,
  maxTokens: 4000,
};

export const socialMediaPrompt: PromptTemplate = {
  id: 'social-media-post',
  name: 'Social Media Post Creator',
  description: 'Creates engaging social media posts for various platforms',
  template: `Create a {{platform}} post about {{topic}}.

Platform: {{platform}}
Content type: {{contentType}}
Tone: {{tone}}

{{#if includeHashtags}}
Include relevant hashtags ({{hashtagCount}} maximum)
{{/if}}

{{#if includeCallToAction}}
Include a clear call-to-action
{{/if}}

{{#if targetAudience}}
Target audience: {{targetAudience}}
{{/if}}

Additional requirements: {{requirements}}

Remember to follow {{platform}} best practices and character limits.`,
  variables: [
    {
      name: 'platform',
      type: 'string',
      description: 'Social media platform',
      required: true,
      options: ['Twitter', 'LinkedIn', 'Instagram', 'Facebook', 'TikTok'],
    },
    {
      name: 'topic',
      type: 'string',
      description: 'Post topic or subject',
      required: true,
    },
    {
      name: 'contentType',
      type: 'string',
      description: 'Type of content',
      required: true,
      options: ['announcement', 'tip', 'question', 'behind-the-scenes', 'educational', 'promotional'],
    },
    {
      name: 'tone',
      type: 'string',
      description: 'Post tone',
      required: true,
      options: ['professional', 'casual', 'funny', 'inspirational', 'informative'],
      defaultValue: 'professional',
    },
    {
      name: 'includeHashtags',
      type: 'boolean',
      description: 'Include relevant hashtags',
      required: false,
      defaultValue: true,
    },
    {
      name: 'hashtagCount',
      type: 'number',
      description: 'Maximum number of hashtags',
      required: false,
      defaultValue: 5,
    },
    {
      name: 'includeCallToAction',
      type: 'boolean',
      description: 'Include a call-to-action',
      required: false,
      defaultValue: true,
    },
    {
      name: 'targetAudience',
      type: 'string',
      description: 'Target audience',
      required: false,
    },
    {
      name: 'requirements',
      type: 'string',
      description: 'Additional requirements or context',
      required: false,
    },
  ],
  category: 'content',
  tags: ['social-media', 'marketing', 'engagement'],
  model: 'claude-3-sonnet',
  temperature: 0.8,
  maxTokens: 500,
};