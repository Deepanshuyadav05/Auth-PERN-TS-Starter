import {useForm} from "react-hook-form";
import {type SignupFormValues, signupSchema} from "../schemas/auth-schema.ts";
import {Link} from "react-router";
import {resendVerifyEmail, signupUser} from "../api/auth-api.ts";
import {useState} from "react";
import {isAxiosError} from "axios";
import {toast} from "sonner";
import {zodResolver} from "@hookform/resolvers/zod";

function Signup() {

    const [signedUpEmail, setSignedUpEmail] = useState<string | null>(null);

    const {register, handleSubmit, formState: { errors, isSubmitting }} = useForm({
        resolver: zodResolver(signupSchema),
        // Always set defaultValues — avoids React's uncontrolled→controlled
        // warning, and makes reset() / isDirty behave correctly.
        defaultValues: { name: "", email: "", password: "" },
        // Validate once a field has been blurred, not on the first keystroke.
        // Errors appear when the user leaves a field, which feels right.
        mode: "onTouched",
    })

    const onSubmitHandler = async(data:SignupFormValues) => {
        try {
            const result = await signupUser(data)
            console.log(result)
            setSignedUpEmail(data.email)
            toast.success(result.message)
        }
        catch (error) {
            // isAxiosError checks "did this come from axios?" and then TypeScript lets you read error.response
            const message = isAxiosError(error)
                ? error.response?.data?.message ?? "Something went wrong"
                : "Something went wrong"
            toast.error(message);
        }

    }

    async function handleResend() {
        try {
            const result = await resendVerifyEmail(signedUpEmail!);
            toast.success(result.message);
        } catch (error) {
            // isAxiosError checks "did this come from axios?" and then TypeScript lets you read error.response
            const message = isAxiosError(error)
                ? error.response?.data?.message ?? "Something went wrong"
                : "Something went wrong"
            toast.error(message);
        }
    }

    if(signedUpEmail){
        return(
            <div>
                <h1>Check your email</h1>
                <p>We sent a verification link to <b>{signedUpEmail}</b>. Click it to activate your account.</p>
                <button onClick={handleResend}>Resend email</button>
                <br/>
                <Link to="/login">Back to login</Link>

            </div>
        )
    }

    return (
        <div>
            <h1>Signup</h1>
            <form onSubmit={handleSubmit(onSubmitHandler)} noValidate>
                <div>
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Name"
                        {...register("name")}
                    />
                    {errors.name && <p>{errors.name.message}</p>}
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Email"
                        {...register("email")}
                    />
                    {errors.email && <p>{errors.email.message}</p>}
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Password"
                        {...register("password")}
                    />
                    {errors.password && <p>{errors.password.message}</p>}
                </div>

                <button disabled={isSubmitting} type="submit">
                    {isSubmitting ? "Submitting..." : "Signup"}
                </button>
                <p>
                    Already have an account?{" "}<Link to="/login">Log in</Link>
                </p>

            </form>
        </div>
    )
}

export default Signup
