
export interface EmailService {
  send: (data: any) => Promise<any>
}