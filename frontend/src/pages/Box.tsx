import axios from "axios";
import { RiDeleteBin6Line } from "react-icons/ri";
import { toast } from "sonner";

type Lead = {
  id: string | number;
  name: string;
  email: string;
  phoneNumber: string;
  organization: string;
  jobTitle: string;
  location: string;
  interestedService: string;
};

interface LeadBoxProps {
  leads: Lead[];
}

export const LeadBox = ({ leads }: LeadBoxProps) => {
  console.log(leads);
  if (!leads || leads.length === 0) {
    return (
      <p className="text-center font-black mt-10 text-xl">No leads found.</p>
    );
  }

  const handleDelete = async (id: string | number) => {
    console.log("Deleting lead with ID:", id);
    try {
      await axios.delete(`http://localhost:3000/api/v1/lead/${id}`, {
        withCredentials: true,
      });
      toast.success("Lead deleted successfully! Refresh the page to see changes.");
    } catch (error) {
      console.error("Failed to delete lead:", error);
      toast.error("Failed to delete lead.");
    }
  };

  return (
    <div className="mt-2 max-w-6xl mx-auto p-2 rounded">
      <div className="max-w-6xl mx-auto mt-6">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2 text-left">
                Name
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Email
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Phone
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Organization
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Job Title
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Location
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Interested Service
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Delete
              </th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td className="border border-gray-300 px-4 py-2">
                  {lead.name}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {lead.email}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {lead.phoneNumber}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {lead.organization}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {lead.jobTitle}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {lead.location}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {lead.interestedService}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-center">
                  <div className="flex justify-center items-center">
                    <RiDeleteBin6Line
                      size={20}
                      className="text-red-600 cursor-pointer"
                      onClick={() => handleDelete(lead._id)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
