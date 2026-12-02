import { createFileRoute } from "@tanstack/react-router";
import { FormProvider, useForm } from "react-hook-form";
import { formFieldFactory } from "./-form-field";

export const Route = createFileRoute("/posts/")({
  component: RouteComponent,

  loader: ({ context }) => {
    return context.api.getAllPosts();
  },

  pendingComponent: () => <h1>Loading</h1>,
});

type SignForm = {
  name: string;
  email: string;
  password: string;
};

const FormField = formFieldFactory<SignForm>();

function RouteComponent() {
  // const form = useForm<SignForm>({
  //   defaultValues: {
  //     name: "",
  //     email: "",
  //     password: "",
  //   },
  // });
  // return (
  //   <FormProvider {...form}>
  //     <form>
  //       <FormField name="name" />
  //     </form>
  //   </FormProvider>
  // );
  const posts = Route.useLoaderData();
  return <pre>{JSON.stringify(posts, null, 2)}</pre>;
}
