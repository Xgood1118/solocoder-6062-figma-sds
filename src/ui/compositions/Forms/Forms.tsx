import clsx from "clsx";
import { Form, type FormProps } from "primitives";
import "./forms.css";

export type FormBoxProps = FormProps;
export function FormBox({ className, onSubmit, onSuccess, children, ...props }: FormBoxProps) {
  const classNames = clsx(className, "form-box");
  return (
    <Form className={classNames} onSubmit={onSubmit} onSuccess={onSuccess} {...props}>
      {children}
    </Form>
  );
}
