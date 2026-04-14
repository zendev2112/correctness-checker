# Correctness Checker

This project demonstrates safety and liveness properties in a simple Express backend, with automated testing using Jest and CI via GitHub Actions.

## Features
- **/set_temp?value=...**: Safety property (never exceeds max)
- **/heat_to?target=...**: Liveness property (eventually reaches target)
- Automated tests (Jest)
- GitHub Actions workflow for CI

## Usage
1. Install dependencies:
   ```sh
   npm install
   ```
2. Run the app:
   ```sh
   node app.js
   ```
3. Test endpoints:
   ```sh
   curl localhost:3000/set_temp?value=250 # Should fail if > max
   curl localhost:3000/heat_to?target=200 # Should eventually reach
   ```
4. Run tests:
   ```sh
   npm test
   ```

## CI/CD
- On every push/PR, GitHub Actions runs all tests automatically.

## Learning Points
- Safety vs. liveness in distributed systems
- Automated testing and CI with GitHub Actions

---

## Blog Draft

### Correctness Checker: Safety & Liveness with Express and GitHub Actions

**Goal:** Show how to implement and test safety/liveness properties, and automate checks with CI.

- **Safety:** The system never exceeds a maximum temperature.
- **Liveness:** The system eventually reaches a target temperature.
- **CI:** Every push runs tests to catch regressions early.

**Why it matters:** These properties are critical in distributed systems and real-world software. Automated CI ensures reliability and correctness as code evolves.
