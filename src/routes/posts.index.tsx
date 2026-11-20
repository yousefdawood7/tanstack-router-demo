import { createFileRoute } from "@tanstack/react-router";
import { FormProvider, useController, useForm } from "react-hook-form";
import { formFieldFactory } from "./-form-field";

export const Route = createFileRoute("/posts/")({
  component: RouteComponent,
});

type SignForm = {
  name: string;
  email: string;
  password: string;
};

const FormField = formFieldFactory<SignForm>();

function RouteComponent() {
  const form = useForm<SignForm>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
  return (
    <FormProvider {...form}>
      <form>
        <FormField name="name" />
      </form>
    </FormProvider>
  );
}
