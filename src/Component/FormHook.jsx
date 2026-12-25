import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import SubmitButton from "./Repeated-components/SubmitButton";

const schema = z
  .object({
    name: z.string().min(2, "Name must have minimum 2 characters"),
    email: z.email("Enter a valid email"),
    password: z
      .string()
      .min(8, "Password must have 8 characters")
      .regex(/[A-Z]/, "Enter at least one capital letter")
      .regex(/[0-9]/, "Enter at least one number")
      .regex(/[^A-Za-z0-9\s]/, "Enter at least one special character"),
    age: z.coerce.number("Enter a number").min(18, "You must be 18 or older"),
    confirmPassword: z.string().min(1, "Confirm Password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password doesn't match",
    path: ["confirmPassword"],
  });

const fakeServer = async (data) => {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  if (data.email === "taken@example.com") {
    return { ok: false, message: "Email already exists" };
  }
  return { ok: true };
};

function FormHook() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const result = await fakeServer(data);

      if (!result.ok) {
        setError("email", { message: result.message });
        return; // stop here, so the form isn't cleared
      }

      console.log("Saved:", data);
      reset();
    } catch {
      setError("root", { message: "Something went wrong. Try again." });
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name")} placeholder="Name" />
        {errors.name && <p>{errors.name.message}</p>}
        <br />
        <br />
        <input {...register("email")} placeholder="Email" />
        {errors.email && <p>{errors.email.message}</p>}
        <br />
        <br />
        <input {...register("age")} placeholder="age" />
        {errors.age && <p>{errors.age.message}</p>}
        <br />
        <br />
        <input
          type="password"
          {...register("password", { deps: ["confirmPassword"] })}
          placeholder="password"
        />
        {errors.password && <p>{errors.password.message}</p>}
        <br />
        <br />

        <input
          type="password"
          {...register("confirmPassword")}
          placeholder="Confirm Password"
        />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
        <br />
        <br />
        {errors.root && <p>{errors.root.message}</p>}
        <SubmitButton isSubmitting={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </SubmitButton>
      </form>
    </div>
  );
}

export default FormHook;
