import { ok, unprocessableEntityError } from '@/presentation/helpers';
import { HttpResponse, Middleware } from '@/presentation/protocols';
// import { object, string, number } from 'yup';
import i18next from 'i18next';
import { zodI18nMap } from 'zod-i18n-map';
import { z } from 'zod';
import translation from 'zod-i18n-map/locales/pt/zod.json'
import { UnprocessableEntityError } from '@/errors';

export class ZodValidatorMiddleware implements Middleware {
    constructor(private readonly schema: any) { }

    async handle(request: any): Promise<HttpResponse> {
        try {
            i18next.init({
                // debug: true,
                lng: 'pt',
                resources: {
                    pt: { zod: translation }
                }
            });
            z.setErrorMap(zodI18nMap)

            this.schema.parse(request.body);

            return ok({});
        } catch (error: any) {
            return unprocessableEntityError(new UnprocessableEntityError(error?.errors ?? error));
        }
    }
}