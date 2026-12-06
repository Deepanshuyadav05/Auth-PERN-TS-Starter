import {useAuthStore} from "../store/auth-store.ts";
import {logoutUser} from "../api/auth-api.ts";
import {isAxiosError} from "axios";
import {toast} from "sonner";
import {useNavigate} from "react-router";

export default Dashboard

function Dashboard() {

    const navigate = useNavigate();
    const clearAuth = useAuthStore((s) => s.clearAuth)
    const user = useAuthStore((s => s.user));
    if (!user) return null


    const handleLogout = async() => {
        try {
            await logoutUser()
            toast.success("User logged out successfully")
        }
        catch(error){
            // isAxiosError checks "did this come from axios?" and then TypeScript lets you read error.response
            const message = isAxiosError(error)
                ? error.response?.data?.message ?? "Something went wrong"
                : "Something went wrong"
            toast.error(message);
        }
        finally {
            //what if the logout request fails, for example because the server is down? The user still clicked "log out", so they should end up logged out on this screen anyway.
            // hence we will put the clearing part in finally block not after the await. Same idea as the finally in your use-auth-init.ts.
            clearAuth()

            navigate("/login")
        }
    }

    return (
        <>
            <div>Dashboard</div>
            <h2>Welcome {user.name}</h2>
            <p>Email: {user.email}</p>
            <p>Email : {user.isEmailVerified ? "Verified" : "Not verified"}</p>
            <button onClick={handleLogout}>Logout</button>
        </>


)
}
