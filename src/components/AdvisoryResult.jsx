const AdvisoryResult = ({ result }) => {

  if (!result) return null;

  return (
    <div className="result-container">

      {/* Weather */}
      <div className="weather-card">
        <h3>🌤 Current Weather</h3>

        <p>🌡 Temperature</p>
        <p>{result.temperature} °C</p>

        <p>💧 Humidity</p>
        <p>{result.humidity}%</p>

        <p>☁ Condition</p>
        <p>{result.weatherCondition}</p>
      </div>

      <h3>🌱 Smart Advisory Based on Crop, Weed Type & Weather</h3>

      {/* Non chemical */}
      <div className="card">
        <h3>✅ Non-Chemical Methods</h3>

        <ul>
          {result.nonChemical && result.nonChemical.length > 0 ? (
            result.nonChemical.map((m, i) => (
              <li key={i}>{m}</li>
            ))
          ) : (
            <p>No non-chemical methods found</p>
          )}
        </ul>
      </div>

      {/* Chemical */}
      <div className="card">
        <h3>⚠ Chemical References</h3>

        <ul>
          {result.chemicalReference && result.chemicalReference.length > 0 ? (
            result.chemicalReference.map((c, i) => (
              <li key={i}>{c}</li>
            ))
          ) : (
            <p>No chemical references found</p>
          )}
        </ul>
      </div>

    </div>
  );
};

export default AdvisoryResult;