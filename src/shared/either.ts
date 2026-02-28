export class Either {
  private readonly value: unknown;

  private constructor(value: unknown) {
    this.value = value;
  }

  static left(value: unknown): Either {
    return new Either(value);
  }

  static right(value: unknown): Either {
    return new Either(value);
  }

  isLeft(): boolean {
    return this.value instanceof Error;
  }

  isRight(): boolean {
    return !this.isLeft();
  }

  getLeft(): unknown {
    if (this.isLeft()) {
      return this.value;
    }
    throw new Error("Cannot get left value from right");
  }

  getRight(): unknown {
    if (this.isRight()) {
      return this.value;
    }
    throw new Error("Cannot get right value from left");
  }
}
