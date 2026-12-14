import { useForm } from "react-hook-form";

 export default function Login() {
    const { register, handleSubmit, formState: {errors}} = useForm();

    return (
        <div className="min-h-screen flex flex-col justify-center items-center p-4">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-sky-500 mb-6">Login</h1>

            <form onSubmit={handleSubmit(() => undefined)} className="flex flex-col gap-3 w-full max-w-[280px]">

                <label className="text-sky-500 font-bold">Email</label>
                <input
                    type="email"
                    className="input w-full"
                    {...register("email", {
                        required: "This field is required",
                        maxLength: {
                            value: 50,
                            message: "Maximum 50 characters"
                        }
                    })}
                />
                {errors.email && <p className="text-red-500">{errors.email.message}</p>}

                <label className="text-sky-500 font-bold">Password</label>
                <input
                    type="password"
                    className="input w-full"
                    {...register("password", {
                        required: "This field is required",
                        maxLength: {
                            value: 50,
                            message: "Maximum 50 characters"
                        }
                    })}
                />
                {errors.password && <p className="text-red-500">{errors.password.message}</p>}

                <button type="submit" className="btn btn-info mt-2">Login</button>
            </form>
        </div>
    )
}

