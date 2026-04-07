import AWS from 'aws-sdk';
import config from '../config';
import { logPayment } from './logger';

const s3 = new AWS.S3({
  accessKeyId: config.AWS_ACCESS_KEY_ID,
  secretAccessKey: config.AWS_SECRET_ACCESS_KEY,
  region: config.AWS_REGION,
});

export interface UploadOptions {
  Bucket?: string;
  Key: string;
  Body: Buffer;
  ContentType: string;
  ACL?: string;
}

export async function uploadToS3(options: UploadOptions): Promise<string> {
  const bucket = options.Bucket || config.AWS_S3_BUCKET;

  try {
    const result = await s3
      .upload({
        Bucket: bucket,
        Key: options.Key,
        Body: options.Body,
        ContentType: options.ContentType,
        ACL: options.ACL || 'private',
      })
      .promise();

    logPayment.success('File uploaded to S3', { key: options.Key, bucket });
    return result.Location;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to upload to S3', { key: options.Key, error: errorMessage });
    throw error;
  }
}

export async function getSignedUrl(
  key: string,
  expiresIn: number = 3600
): Promise<string> {
  try {
    const url = s3.getSignedUrl('getObject', {
      Bucket: config.AWS_S3_BUCKET,
      Key: key,
      Expires: expiresIn,
    });

    logPayment.info('Signed URL generated', { key, expiresIn });
    return url;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to generate signed URL', { key, error: errorMessage });
    throw error;
  }
}

export async function deleteFromS3(key: string): Promise<void> {
  try {
    await s3
      .deleteObject({
        Bucket: config.AWS_S3_BUCKET,
        Key: key,
      })
      .promise();

    logPayment.success('File deleted from S3', { key });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to delete from S3', { key, error: errorMessage });
    throw error;
  }
}

export async function listObjects(prefix: string): Promise<AWS.S3.ObjectList> {
  try {
    const result = await s3
      .listObjectsV2({
        Bucket: config.AWS_S3_BUCKET,
        Prefix: prefix,
      })
      .promise();

    return result.Contents || [];
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to list S3 objects', { prefix, error: errorMessage });
    throw error;
  }
}

export default s3;
