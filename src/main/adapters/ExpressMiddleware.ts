import { HttpResponse, Middleware } from '@/presentation/protocols'

import { Request, Response, NextFunction } from 'express'

export const adaptMiddleware = (middleware: Middleware) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const request = {
      accessToken: req.headers?.['x-access-token'],
      ...(req.headers || {}),
      body: req.body,
    }

    const httpResponse: HttpResponse = await middleware.handle(request);

    if (httpResponse.statusCode === 200) {
      Object.assign(req.body, httpResponse.body)
      next()
    } else {
      if (httpResponse.statusCode === 422) {
        res.status(httpResponse.statusCode).json({
          error: httpResponse.body.messageObj
        })
      } else {
        res.status(httpResponse.statusCode).json({
          error: httpResponse.body.message
        })
      }
    }
  }
}