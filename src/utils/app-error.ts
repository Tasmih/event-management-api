type ValidationError = {
  field: string;
  message: string;
};

export class AppError extends Error {
  statusCode: number;
  errors: ValidationError[] | undefined;

  constructor(
    message: string,
    statusCode: number,
    errors?: ValidationError[]
  ) {
    super(message);

    this.statusCode = statusCode;
    this.errors = errors;
  }
}