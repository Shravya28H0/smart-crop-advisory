import { useState } from "react";
import { getAdvisory } from "../services/api";

const locationData = {
  "South India": {
    "Telangana": ["Hyderabad", "Warangal", "Karimnagar"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
    "Karnataka": ["Bangalore", "Mysore"]
  },
  "North India": {
    "Delhi": ["New Delhi"],
    "Punjab": ["Amritsar", "Ludhiana"]
  }
};

const AdvisoryForm = ({ onResult }) => {

  const [formData, setFormData] = useState({
    crop: "",
    weedCategory: "",
    region: ""
  });

  const [region, setRegion] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegionChange = (e) => {
    const value = e.target.value;
    setRegion(value);
    setState("");
    setDistrict("");
  };

  const handleStateChange = (e) => {
    const value = e.target.value;
    setState(value);
    setDistrict("");
  };

  const handleDistrictChange = (e) => {
    const selectedDistrict = e.target.value;

    setDistrict(selectedDistrict);

    // Update formData region here
    setFormData((prev) => ({
      ...prev,
      region: selectedDistrict
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.region) {
      alert("Please select district");
      return;
    }

    try {
      const response = await getAdvisory(formData);

      console.log("API RESPONSE:", response.data); // debug

      onResult(response.data);

    } catch (error) {
      console.error("Error fetching advisory:", error);
    }
  };

  const states = region ? Object.keys(locationData[region]) : [];
  const districts = state ? locationData[region][state] : [];

  return (
    <div className="card">
      <h2>🌾 Select Field Details</h2>

      <form onSubmit={handleSubmit}>

        {/* Crop */}
        <select name="crop" onChange={handleChange} required>
          <option value="">Crop</option>
          <option value="Rice">Rice</option>
          <option value="Wheat">Wheat</option>
        </select>

        {/* Weed */}
        <select name="weedCategory" onChange={handleChange} required>
          <option value="">Weed Type</option>
          <option value="Grassy">Grassy</option>
          <option value="Broadleaf">Broadleaf</option>
          <option value="Sedge">Sedge</option>
        </select>

        {/* Region */}
        <select value={region} onChange={handleRegionChange} required>
          <option value="">Region</option>
          {Object.keys(locationData).map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        {/* State */}
        {region && (
          <select value={state} onChange={handleStateChange} required>
            <option value="">State</option>
            {states.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        )}

        {/* District */}
        {state && (
          <select value={district} onChange={handleDistrictChange} required>
            <option value="">District</option>
            {districts.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        )}

        <button type="submit">
          🌿 Get Sustainable Advisory
        </button>

      </form>
    </div>
  );
};

export default AdvisoryForm;