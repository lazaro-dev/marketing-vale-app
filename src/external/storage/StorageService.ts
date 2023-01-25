
export interface StorageService<RequestPut = any, ResponsePut = any> {
  putObject: (data: RequestPut) => Promise<ResponsePut>
  getObject: (key: string) => string
}
