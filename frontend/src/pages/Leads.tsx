import axios from "axios";
import { useEffect, useState } from "react";
import { LeadBox } from "./Box";
import { Form } from "./Form";

interface Lead {
  _id: string | number;
  name: string;
  email: string;
  phoneNumber: string;
  organization: string;
  jobTitle: string;
  location: string;
  interestedService: string;
}

export const Leads = () => {
  const [allLeads, setAllLeads] = useState<Lead[]>([]);
  const [searchItem, setSearchItem] = useState("");
  const [btn, setBtn] = useState(false);

  useEffect(() => {
    const fetchLeads = async () => {
      const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/lead/`);
      setAllLeads(data.data);
    };
    fetchLeads();
  }, []);

  const filterLeadsByName = Array.isArray(allLeads)
  ? allLeads.filter((lead) =>
      (lead.name ?? "").toLowerCase().includes(searchItem.toLowerCase()) ||
      (lead.email ?? "").toLowerCase().includes(searchItem.toLowerCase()) ||
      (lead.organization ?? "").toLowerCase().includes(searchItem.toLowerCase())
    )
  : [];


  return (
    <div>
      <div className="max-w-6xl mx-auto p-4 bg-white rounded shadow relative">
        <div className="max-w-6xl mx-auto p-4">
          <div className="flex justify-between items-center ">
            <h1 className="text-2xl font-bold uppercase text-gray-700">
              ALL Leads
            </h1>
            <p className="text-md font-bold text-gray-600">
              Total Leads: {allLeads?.length || 0}
            </p>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <input
            type="text"
            placeholder="Search leads by name, email, or company"
            className="max-w-6xl p-2 border border-gray-300 rounded-xl w-[84%]"
            onChange={(e) => setSearchItem(e.target.value)}
          />
          <button
            className="bg-gray-900 hover:bg-gray-800 hover:text-white text-white p-2 rounded-xl w-[15%] cursor-pointer"
            onClick={() => setBtn((prev) => !prev)}
          >
            {btn ? "Close Form" : "Add Lead"}
          </button>
        </div>
        <div className="absolute top-30 left-0 right-0 z-10 w-full max-w-6xl mx-auto mt-10">
          {btn && <Form />}
        </div>
      </div>
      <LeadBox leads={filterLeadsByName} />
    </div>
  );
};
