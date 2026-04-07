import Anthropic from '@anthropic-ai/sdk';
import config from '../config';
import { logClaude } from './logger';
import { ClaudeAPIError } from '../types/ai.types';

const anthropic = new Anthropic({
  apiKey: config.ANTHROPIC_API_KEY,
  timeout: config.ANTHROPIC_TIMEOUT,
});

export interface MessageInput {
  role: 'user' | 'assistant';
  content: string;
}

export interface ClaudeResponse {
  content: string;
  tokensUsed: number;
  stopReason: string;
}

export async function callClaude(
  systemPrompt: string,
  messages: MessageInput[],
  maxTokens: number = config.ANTHROPIC_MAX_TOKENS
): Promise<ClaudeResponse> {
  try {
    const messageList = messages.map((msg) => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    }));

    logClaude.info('Calling Claude API', {
      messageCount: messages.length,
      systemPromptLength: systemPrompt.length,
      maxTokens,
    });

    const response = await anthropic.messages.create({
      model: config.ANTHROPIC_MODEL,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: messageList,
    });

    const content = response.content[0];
    if (content.type !== 'text') {
      throw new ClaudeAPIError('Unexpected response type from Claude');
    }

    const tokensUsed =
      (response.usage.input_tokens || 0) + (response.usage.output_tokens || 0);

    logClaude.info('Claude API response received', {
      tokensUsed,
      stopReason: response.stop_reason,
    });

    return {
      content: content.text,
      tokensUsed,
      stopReason: response.stop_reason || 'end_turn',
    };
  } catch (error: unknown) {
    if (error instanceof Anthropic.APIError) {
      logClaude.error('Claude API error', {
        status: error.status,
        message: error.message,
        type: error.type,
      });

      if (error.status === 401) {
        throw new ClaudeAPIError('Invalid API key');
      } else if (error.status === 429) {
        throw new ClaudeAPIError('Rate limit exceeded. Please try again later.');
      } else if (error.status === 400) {
        throw new ClaudeAPIError('Invalid request: ' + error.message);
      }

      throw new ClaudeAPIError('Claude API error: ' + error.message);
    }

    if (error instanceof Error) {
      if (error.name === 'TimeoutError' || error.message.includes('timeout')) {
        logClaude.error('Claude API timeout', { error: error.message });
        throw new ClaudeAPIError('Request timed out. Please try again.');
      }

      logClaude.error('Unexpected error calling Claude', { error: error.message });
      throw new ClaudeAPIError('An unexpected error occurred');
    }

    logClaude.error('Unknown error calling Claude');
    throw new ClaudeAPIError('An unexpected error occurred');
  }
}

export async function callClaudeWithRetry(
  systemPrompt: string,
  messages: MessageInput[],
  maxTokens?: number,
  retries: number = 1
): Promise<ClaudeResponse> {
  try {
    return await callClaude(systemPrompt, messages, maxTokens);
  } catch (error) {
    if (retries > 0 && error instanceof ClaudeAPIError) {
      if (
        error.message.includes('timeout') ||
        error.message.includes('rate limit')
      ) {
        logClaude.info('Retrying Claude API call', { retriesLeft: retries });
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return callClaudeWithRetry(systemPrompt, messages, maxTokens, retries - 1);
      }
    }
    throw error;
  }
}

export async function callClaudeVision(
  systemPrompt: string,
  imageBase64: string,
  imageMediaType: string = 'image/jpeg',
  maxTokens: number = 1024
): Promise<ClaudeResponse> {
  try {
    logClaude.info('Calling Claude Vision API', {
      imageSize: imageBase64.length,
      mediaType: imageMediaType,
    });

    const response = await anthropic.messages.create({
      model: config.ANTHROPIC_MODEL,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: imageMediaType as Anthropic.ImageBlockParamSourceMediaType,
                data: imageBase64,
              },
            },
          ],
        },
      ],
    });

    const content = response.content[0];
    if (content.type !== 'text') {
      throw new ClaudeAPIError('Unexpected response type from Claude Vision');
    }

    const tokensUsed =
      (response.usage.input_tokens || 0) + (response.usage.output_tokens || 0);

    logClaude.info('Claude Vision API response received', { tokensUsed });

    return {
      content: content.text,
      tokensUsed,
      stopReason: response.stop_reason || 'end_turn',
    };
  } catch (error: unknown) {
    if (error instanceof Anthropic.APIError) {
      logClaude.error('Claude Vision API error', {
        status: error.status,
        message: error.message,
      });
      throw new ClaudeAPIError('Vision API error: ' + error.message);
    }

    logClaude.error('Claude Vision API error', { error });
    throw new ClaudeAPIError('Failed to analyze image');
  }
}

export default anthropic;
