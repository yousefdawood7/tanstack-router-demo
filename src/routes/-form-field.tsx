import { useFormContext, type FieldValues, type Path } from "react-hook-form";

type FormFieldProps<TFields> = {
  name: Path<TFields>;
};

export default function FormField<TFields>({ name }: FormFieldProps<TFields>) {
  const { register } = useFormContext();

  return <input {...register(name)}></input>;
}

export function formFieldFactory<TFields extends FieldValues>() {
  return FormField<TFields>;
}
