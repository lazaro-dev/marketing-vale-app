import * as AWS from 'aws-sdk';
import { StorageService } from "@/external/storage/StorageService"
import { ImageHelper } from './ImageHelper';

export class StorageS3 implements StorageService<RequestDataFile> {
    private s3Bucket: AWS.S3;

    constructor() {
        this.s3Bucket = new AWS.S3(
            {
                params: { Bucket: process.env.AWS_BUCKET },
                credentials: {
                    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
                    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? ''
                }
            });
    }

    async putObject(data: RequestDataFile): Promise<any> {
        const buf: Buffer = Buffer.from(data.file.replace(/^data:image\/\w+;base64,/, ""), 'base64');
        const type: string = data.file.split(';')[0].split('/')?.[1];
        const dataObj: any = {
            Key: `${data?.keyObject ?? ImageHelper.getRandomFileName()}.${type}`,
            Body: buf,
            ContentEncoding: 'base64',
            ContentType: `image/${type}`
        };

        const { Location, Key } = await this.s3Bucket.upload(dataObj).promise();

        return { location: Location, key: Key }
    }

    getObject(key: string): string {
        const presignedUrl = this.s3Bucket.getSignedUrl('getObject', {
            Bucket: process.env.S3_BUCKET,
            Key: key,
            Expires: 100
        });

        return presignedUrl;
    }
}

export type RequestDataFile = {
    file: string
    keyObject?: string
}