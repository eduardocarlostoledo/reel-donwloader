export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.status = 400;
    this.name = 'ValidationError';
  }
}

export class ProcessingError extends Error {
  constructor(message) {
    super(message);
    this.status = 500;
    this.name = 'ProcessingError';
  }
}

export class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.status = 404;
    this.name = 'NotFoundError';
  }
}
