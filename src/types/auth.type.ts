export interface ISendOtp {
    email: string
}

export interface ISendOtpResponse<T> {
  statusCode: number
  success: boolean
  message: string
  data: T
}
