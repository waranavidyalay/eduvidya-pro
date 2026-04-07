import { RtcTokenBuilder, RtcRole } from 'agora-access-token';
import config from '../config';
import logger, { logAgora } from './logger';

const { AGORA_APP_ID, AGORA_APP_CERTIFICATE, AGORA_TOKEN_EXPIRY_BUFFER_MINUTES, AGORA_MAX_TOKEN_EXPIRY_SECONDS } = config;

export enum AgoraRole {
  PUBLISHER = 1,
  SUBSCRIBER = 2,
}

export interface AgoraTokenParams {
  channelName: string;
  uid: number;
  role?: AgoraRole;
}

/**
 * Generate Agora RTC token for video session
 */
export function generateAgoraToken(params: AgoraTokenParams): string {
  const { channelName, uid, role = AgoraRole.PUBLISHER } = params;

  if (!AGORA_APP_ID || !AGORA_APP_CERTIFICATE) {
    logger.warn('Agora credentials not configured, returning mock token');
    return `mock_token_${channelName}_${uid}`;
  }

  const expirationTimeInSeconds = AGORA_MAX_TOKEN_EXPIRY_SECONDS;
  const currentTimestamp = Math.floor(Date.now() / 1000);
  const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

  const token = RtcTokenBuilder.buildTokenWithUid(
    AGORA_APP_ID,
    AGORA_APP_CERTIFICATE,
    channelName,
    uid,
    RtcRole(role),
    privilegeExpiredTs,
    privilegeExpiredTs
  );

  logAgora.tokenGenerated(channelName, uid.toString(), role === AgoraRole.PUBLISHER ? 'publisher' : 'subscriber');

  return token;
}

/**
 * Generate Agora token for specific session with custom expiry
 */
export function generateSessionToken(
  channelName: string,
  uid: number,
  sessionStartTime: Date,
  sessionDurationMinutes: number,
  role: AgoraRole = AgoraRole.PUBLISHER
): string {
  if (!AGORA_APP_ID || !AGORA_APP_CERTIFICATE) {
    logger.warn('Agora credentials not configured, returning mock token');
    return `mock_token_${channelName}_${uid}`;
  }

  // Token should be valid from now until session end + buffer
  const now = Math.floor(Date.now() / 1000);
  const sessionEnd = Math.floor(sessionStartTime.getTime() / 1000) + (sessionDurationMinutes * 60);
  const privilegeExpiredTs = sessionEnd + (AGORA_TOKEN_EXPIRY_BUFFER_MINUTES * 60);

  // Ensure token is valid for at least 30 minutes
  const minExpiry = now + 1800;
  const finalExpiry = Math.max(privilegeExpiredTs, minExpiry);

  const token = RtcTokenBuilder.buildTokenWithUid(
    AGORA_APP_ID,
    AGORA_APP_CERTIFICATE,
    channelName,
    uid,
    RtcRole(role),
    now,
    finalExpiry
  );

  return token;
}

/**
 * Generate unique Agora channel name for session
 */
export function generateAgoraChannel(sessionId: string): string {
  return `session_${sessionId}`;
}

/**
 * Get Agora app ID
 */
export function getAgoraAppId(): string {
  return AGORA_APP_ID || 'mock-app-id';
}

/**
 * Validate Agora credentials
 */
export function isAgoraConfigured(): boolean {
  return Boolean(AGORA_APP_ID && AGORA_APP_CERTIFICATE);
}

/**
 * Get role display name
 */
export function getRoleDisplayName(role: AgoraRole): string {
  return role === AgoraRole.PUBLISHER ? 'Tutor' : 'Student';
}
