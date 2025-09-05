import axios from "axios";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { SyncLoader } from "react-spinners";
import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  phoneNumber: string;
  jobTitle: string;
  location: string;
  interestedService: string;
  organization: string;
}

export const Form = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();
  const [loader, setLoader] = useState(false);

  const onSubmit = async (data: FormData) => {
    try {
      setLoader(true);
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/lead/`, data, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.msg);
        reset();
      }
    } catch (error) {
      toast.error(
        (axios.isAxiosError(error) && error.response?.data?.msg) || "Something went wrong"
      );
      console.error("Error submitting form:", error);
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="mt-4 max-w-6xl mx-auto rounded shadow">
      <div className="w-full">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-6xl mx-auto p-4 bg-white rounded shadow mt-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="name" className="mb-2 font-bold text-gray-700">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="p-2 border border-gray-300 rounded"
                {...register("name", {
                  required: "Name is required",
                })}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="mb-2 font-bold text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="p-2 border border-gray-300 rounded"
                {...register("email", {
                  required: "Email is required",
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor="phone" className="mb-2 font-bold text-gray-700">
                Phone
              </label>
              <input
                type="text"
                id="phoneNumber"
                className="p-2 border border-gray-300 rounded"
                {...register("phoneNumber", {
                  required: "Phone number is required",
                })}
              />
              {errors.phoneNumber && (
                <p className="text-red-500 text-sm">
                  {errors.phoneNumber.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="jobTitle"
                className="mb-2 font-bold text-gray-700"
              >
                Job Title
              </label>
              <input
                type="text"
                id="jobTitle"
                className="p-2 border border-gray-300 rounded"
                {...register("jobTitle", {
                  required: "Job Title is required",
                })}
              />
              {errors.jobTitle && (
                <p className="text-red-500 text-sm">
                  {errors.jobTitle.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="location"
                className="mb-2 font-bold text-gray-700"
              >
                Location
              </label>
              <input
                type="text"
                id="location"
                className="p-2 border border-gray-300 rounded"
                {...register("location", {
                  required: "Location is required",
                })}
              />
              {errors.location && (
                <p className="text-red-500 text-sm">
                  {errors.location.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor="service" className="mb-2 font-bold text-gray-700">
                Interested Service
              </label>
              <input
                type="text"
                id="service"
                className="p-2 border border-gray-300 rounded"
                {...register("interestedService", {
                  required: "Service is required",
                })}
              />
              {errors.interestedService && (
                <p className="text-red-500 text-sm">
                  {errors.interestedService.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="organization"
                className="mb-2 font-bold text-gray-700"
              >
                Organization
              </label>
              <input
                type="text"
                id="organization"
                className="p-2 border border-gray-300 rounded"
                {...register("organization", {
                  required: "Organization is required",
                })}
              />
              {errors.organization && (
                <p className="text-red-500 text-sm">
                  {errors.organization.message}
                </p>
              )}
            </div>
          </div>
          <button
            className="max-w-6xl  mx-auto bg-gray-900 hover:bg-gray-800 hover:text-white text-white p-2.5 rounded-xl mt-4 w-full cursor-pointer"
            type="submit"
          >
            {loader ? <SyncLoader size={6} color="#fff" /> : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};
