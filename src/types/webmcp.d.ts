import "react";

declare module "react" {
  /* eslint-disable @typescript-eslint/no-unused-vars */
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
  }

  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
  }

  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  /* eslint-enable @typescript-eslint/no-unused-vars */
}
