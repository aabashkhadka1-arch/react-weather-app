function About() {
  return (
    <section className="content-page">
      <h1>About Our Weather App</h1>

      <p>
        Weather App is a responsive web application designed
        to provide users with current weather information
        for different cities around the world.
      </p>

      <h2>Project Objectives</h2>

      <ul>
        <li>Display real-time weather information.</li>
        <li>Allow users to select different global cities.</li>
        <li>Provide Celsius and Fahrenheit temperature units.</li>
        <li>Save user preferences using Local Storage.</li>
        <li>Provide a responsive and user-friendly interface.</li>
      </ul>

      <h2>Technologies Used</h2>

      <div className="tech-grid">
        <div className="tech-card">
          <h3>React.js</h3>
          <p>Used to build reusable user interface components.</p>
        </div>

        <div className="tech-card">
          <h3>React Router</h3>
          <p>Used for navigation between application pages.</p>
        </div>

        <div className="tech-card">
          <h3>Axios</h3>
          <p>Used to fetch weather data from the API.</p>
        </div>

        <div className="tech-card">
          <h3>CSS</h3>
          <p>Used to create a responsive and attractive design.</p>
        </div>

        <div className="tech-card">
          <h3>Local Storage</h3>
          <p>Used to preserve the user's temperature preference.</p>
        </div>

        <div className="tech-card">
          <h3>OpenWeatherMap</h3>
          <p>Provides live weather information.</p>
        </div>
      </div>
    </section>
  );
}

export default About;