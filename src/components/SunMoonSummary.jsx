import formatTime from "../utils/formatTime";

function SunMoonSummary({ weather }) {
  const daily = weather.daily;

  return (
    <section className="sun-summary">
      <h3>Sun & Moon Summary</h3>

      <div className="sun-grid">
        <div className="sun-item">
          <span className="sun-symbol">☀</span>
          <div>
            <small>Sunrise</small>
            <strong>{formatTime(daily.sunrise[0])}</strong>
          </div>
        </div>

        <div className="sun-curve">
          <span>☀</span>
          <div />
        </div>

        <div className="sun-item">
          <span className="sun-symbol">☀</span>
          <div>
            <small>Sunset</small>
            <strong>{formatTime(daily.sunset[0])}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SunMoonSummary;
