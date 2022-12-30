import { HttpRequest, HttpResponse } from "@/presentation/protocols";
import * as express from "express";

export const adaptRoute = (controller: any, method: string) => {
  return async (req: express.Request, res: express.Response) => {
    const httpRequest: HttpRequest = {
      body: {
        ...(req.body || {})
      },
      params: {
        ...(req.params || {})
      },
      query: {
        ...(req.query || {})
      },
    }

    if(typeof controller?.[method] !== 'function'){
      throw new Error(`'${method}' not exist in class ${controller?.constructor?.name}`);
    }

    const httpResponse: HttpResponse = await controller[method](httpRequest);

    if (httpResponse.statusCode >= 200 && httpResponse.statusCode <= 299) {
      res.status(httpResponse.statusCode).json(httpResponse.body)
    } else {
      res.status(httpResponse.statusCode).json({
        error: httpResponse.body.message
      })
    }
  }
}