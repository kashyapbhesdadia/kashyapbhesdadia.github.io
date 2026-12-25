import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import SubmitButton from "./Repeated-components/SubmitButton";

const schema = z.object({
  fullName: z.string().min(2, "Enter atlest 2 characters"),
  email: z.email("Enter a valid email"),
  experience: z.coerce
    .number("Please enter a number")
    .min(0, "The number must be equal to or greater than 0"),
  url: z.url("Enter a valid url"),
  cv: z.string().min(50, "Write at least 50 characters"),
});
function JobForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { fullName: "", email: "", experience: "", url: "", cv: "" },
  });
  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1500)); // pretend server
    console.log("Saved", data);
    reset();
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("fullName")} placeholder="Full name" />
        {errors.fullName && <p>{errors.fullName.message}</p>}
        kashyap
        <br />
        <br />
        <input {...register("email")} placeholder="Email" />
        {errors.email && <p>{errors.email.message}</p>}
        test@gmail.com
        <br />
        <br />
        <input {...register("experience")} placeholder="Experience" />
        {errors.experience && <p>{errors.experience.message}</p>}
        1
        <br />
        <br />
        <input {...register("url")} placeholder="URL" />
        {errors.url && <p>{errors.url.message}</p>}
        http://localhost:5173/job-form
        <br />
        <br />
        <textarea {...register("cv")} placeholder="Cover letter" />
        {errors.cv && <p>{errors.cv.message}</p>}
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. In facere
        ratione tempore accusantium vel corporis laboriosam distinctio saepe
        libero nisi? Quaerat, repellendus dolorem. Excepturi hic nemo
        dignissimos quidem reprehenderit autem.
        <br />
        <br />
        <SubmitButton isSubmitting={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </SubmitButton>
      </form>
    </div>
  );
}

export default JobForm;
