"use client";

import { useEffect, useState } from "react";
import  {Button} from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Checkbox } from "@/app/components/ui/checkbox";
import schema from "@/app/data/udyam_step1_step2_schema.json"

export function UdyamRegistrationForm() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [consentChecked, setConsentChecked] = useState(false);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const step1Fields = schema.fields.filter((f) => f.step === "step-1");

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleValidateOTP = async () => {
    for (const field of step1Fields) {
      const value = formData[field.name] || "";
      if (field.required && !value) {
        alert(`Please fill in ${field.label || "required field"}`);
        return;
      }
    }
    if (!consentChecked) {
      alert("Please give consent");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: "step-1",
          data: formData,
        }),
      });

      const result = await res.json();
      if (!res.ok) {
        alert("Error: " + JSON.stringify(result.errors || result.error));
        setLoading(false);
        return;
      }

      alert("✅ Submission saved successfully!");
      setFormData({});
      setConsentChecked(false);
      fetchSubmissions();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save submission");
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmissions = async () => {
    try {
      const res = await fetch("/api/submissions");
      const data = await res.json();
      setSubmissions(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-800 via-purple-700 to-blue-700 text-white">
        <div className="container mx-auto px-4 py-4 flex items-center space-x-4">
          <img
            src="/placeholder-0fcur.png"
            alt="Emblem"
            className="w-12 h-12 bg-white rounded-full p-1"
          />
          <div>
            <div className="text-lg font-bold">
              सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय
            </div>
            <div className="text-sm font-semibold">
              Ministry of Micro, Small & Medium Enterprises
            </div>
          </div>
        </div>
        <div className="bg-purple-900 bg-opacity-70">
          <div className="container mx-auto px-4 flex space-x-6 py-2 text-sm">
            <a href="#" className="underline">Home</a>
            <a href="#">NIC Code</a>
            <a href="#">Useful Documents ▼</a>
            <a href="#">Print / Verify ▼</a>
            <a href="#">Update Details ▼</a>
            <a href="#">Login ▼</a>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="container mx-auto px-4 mt-8">
        <h1 className="text-xl font-bold text-center text-gray-800">
          UDYAM REGISTRATION FORM - For New Enterprise who are not Registered yet as MSME
        </h1>
      </div>

      {/* Form Section */}
      <div className="container mx-auto px-4 mt-8">
        <div className="border border-gray-300 rounded-md shadow-sm overflow-hidden">
          <div className="bg-[#007bff] text-white px-4 py-2 font-semibold">
            Aadhaar Verification With OTP
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {step1Fields.map((field) => (
                <div key={field.name} className="space-y-2">
                  <Label htmlFor={field.name} className="font-medium text-gray-700">
                    {field.label}
                  </Label>
                  <Input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder || ""}
                    maxLength={field.maxlength}
                    value={formData[field.name] || ""}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="border-gray-300"
                  />
                </div>
              ))}
            </div>

            {/* Info Text */}
            <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
              <li>Aadhaar number shall be required for Udyam Registration.</li>
              <li>The Aadhaar number shall be of the proprietor ... (rest same as site)</li>
            </ul>

            {/* Consent */}
            <div className="flex items-start space-x-3">
              <Checkbox
                id="consent"
                checked={consentChecked}
                onCheckedChange={(checked) => setConsentChecked(checked as boolean)}
              />
              <Label htmlFor="consent" className="text-sm text-gray-700 leading-relaxed">
                I, the holder of the above Aadhaar, hereby give my consent ...
              </Label>
            </div>

            {/* Button */}
            <Button
              onClick={handleValidateOTP}
              disabled={loading}
              className="bg-[#007bff] hover:bg-blue-600 text-white px-6 py-2 font-medium"
            >
              {loading ? "Saving..." : "Validate & Generate OTP"}
            </Button>
          </div>
        </div>

        {/* Saved Submissions Table */}
        {submissions.length > 0 && (
          <div className="mt-10 border-t pt-6">
            <h2 className="text-lg font-semibold mb-4">Saved Submissions</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-2">Step</th>
                    <th className="border p-2">Data</th>
                    <th className="border p-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((sub) => (
                    <tr key={sub._id}>
                      <td className="border p-2">{sub.step}</td>
                      <td className="border p-2">
                        {Object.entries(sub.data)
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(", ")}
                      </td>
                      <td className="border p-2">
                        {new Date(sub.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}