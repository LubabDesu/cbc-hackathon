# Grill Me Prep

## Decision Tree

1. Which idea should be default?
   - Recommendation: keep the textbook bias workflow as the default demo because it has lower API and rendering risk. Keep the climate visualizer as the stretch track if the hackathon theme rewards environmental impact or immersive media.

2. What should the scaffold optimize for?
   - Recommendation: optimize for a thin product loop: input, analysis, generated output, export/share. Avoid building auth, databases, payments, or user settings unless a track requires them.

3. What is the backend boundary?
   - Recommendation: backend owns provider calls, prompt assembly, file parsing, and normalization. Frontend owns interaction state, previews, and demo storytelling.

4. Do we need persistence?
   - Recommendation: start stateless. Add SQLite only if you need history, saved examples, or async job tracking.

5. What is the riskiest unknown?
   - Recommendation: external API reliability. Stub all provider interfaces now, then wire API calls behind service functions so the frontend can keep moving if a provider is slow or unavailable.

6. What should be demoable without API keys?
   - Recommendation: every core screen should have sample-mode output. Judges should see the product loop even if keys fail.

## Tomorrow Checklist

- Confirm track and judging criteria.
- Pick one primary idea within the first hour.
- Replace placeholder service implementations with real provider calls.
- Add one polished sample input and one strong output.
- Practice a 2-minute demo path with fallback sample data.
