import { useContext } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { UserContext } from "../context/UserContext";

export default function Register() {
    const { register: registerUser } = useContext(UserContext);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const showData = (data) => {
        registerUser(data);
        navigate("/");
    };

    return (
        <div className="min-h-screen flex flex-col justify-center items-center p-4">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-sky-500 mb-6">Register</h1>

            <form onSubmit={handleSubmit(showData)} className="flex flex-col gap-3 w-full max-w-[280px]">

                <label className="text-sky-500 font-bold">Name</label>
                <input
                    type="text"
                    className="input w-full"
                    {...register("name", {
                        required: "This field is required",
                        maxLength: {
                            value: 50,
                            message: "Maximum 50 characters"
                        }
                    })}
                />
                {errors.name && <p className="text-red-500">{errors.name.message}</p>}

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

                <button type="submit" className="btn btn-info mt-2">Register
                </button>
            </form>
        </div>
    );
}


