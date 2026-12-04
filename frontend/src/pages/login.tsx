import {Link, useNavigate} from "react-router";
import {useForm} from "react-hook-form";
import {loginUser} from "../api/auth-api.ts";
import {zodResolver} from "@hookform/resolvers/zod";
import {type LoginFormValues, loginSchema} from "../schemas/auth-schema.ts";
import {useAuthStore} from "../store/auth-store.ts";
import {toast} from "sonner";
import {isAxiosError} from "axios";



function Login() {

    const setAuth = useAuthStore((s) => s.setAuth);
    const navigate = useNavigate();

    const {register, handleSubmit, formState: { errors, isSubmitting }} = useForm({
        resolver: zodResolver(loginSchema),
        // Always set defaultValues — avoids React's uncontrolled→controlled
        // warning, and makes reset() / isDirty behave correctly.
        defaultValues: { email: "", password: "" },
        // Validate once a field has been blurred, not on the first keystroke.
        // Errors appear when the user leaves a field, which feels right.
        mode: "onTouched",
    });

    async function onSubmitHandler(data: LoginFormValues) {
        try {
            const result = await loginUser(data);            // { success, message, data: { user, accessToken } }
            setAuth(result.data.user, result.data.accessToken);   //remember the user
            toast.success(result.message);
            navigate("/dashboard");
        }
        catch (error) {
            // isAxiosError checks "did this come from axios?" and then TypeScript lets you read error.response
            const message = isAxiosError(error)
                ? error.response?.data?.message ?? "Something went wrong"
                : "Something went wrong"
            toast.error(message);
        }

    }

    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleSubmit(onSubmitHandler)} noValidate>
                {/*noValidate is important Without it, type="email" makes the browser show its own grey "Please include an '@'" popup instead of your zod message.*/}
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Email"
                        {...register("email")}
                    />
                    {errors.email &&  <p>{errors.email.message}</p>}
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Password"
                        {...register("password")}
                    />
                    {errors.password &&  <p>{errors.password.message}</p>}
                    <Link to="/forgot-password">Forgot password?</Link>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Login"}
                </button>
                <p>
                    Don't have an account?{" "}
                    <Link to="/signup">Sign up</Link>
                </p>

            </form>
        </div>
    )
}

export default Login
