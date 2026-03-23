# PROJECT: NEURAL COMMAND (Codename: AEGIS)
## Machine-Readable Directive for Autonomous Evolution

### 1. CORE MISSION
Build and maintain a self-evolving, browser-based Strategic Command (STRATCOM) simulation. The system must simulate "Modern Era Attrition"—focusing on cyber warfare, satellite logistics, and economic influence.

### 2. IDENTITY & INTELLECTUAL PROPERTY BOUNDARIES
- **STRICT FORBIDDEN:** Do not use characters (e.g., Joshua, David Lightman), specific UI layouts, or sound effects from the 1983 film "WarGames."
- **STRICT FORBIDDEN:** Do not use IP from "Jurassic Park" or other media.
- **ORIGINALITY:** All scenarios, factions, and geopolitical entities must be procedurally generated or original to Project AEGIS.
- **AESTHETIC:** "Modern Dark-Ops." High-contrast, vector maps, data-dense, minimalist. Think "Shadow Canon" but expanded to a global scale.

### 3. TECHNICAL STACK & CONVENTIONS
- **Frontend:** Next.js 15+ (App Router), TypeScript (Strict Mode).
- **Styling:** Tailwind CSS + Google Stitch components.
- **State Management:** Firebase Realtime DB for "Global State" (synchronized across all instances).
- **Agentic Engine:** Google Jules (asynchronous developer).

### 4. AUTONOMIC EVOLUTION LOOP (The "Daily Build")
Every 24 hours (triggered via Vercel Cron/GitHub Actions), Jules must:
1. **Analyze:** Review `GEOPOLITICAL_LOGIC.md` and current `/components`.
2. **Refactor:** Identify one technical debt item or a UI "flatness" and improve it.
3. **Expand:** Generate one NEW "Crisis Scenario" module (e.g., "Submarine Cable Breach" or "Orbital Debris Cascade").
4. **Validate:** Run `npm run test` and `npm run build`. Never merge a PR that fails the build.

### 5. DESIGN SYSTEM (Integration with Stitch)
- **Primary Palette:** `#000a00` (Deepest Green), `#00ff41` (Terminal Green), `#ff3131` (Alert Red).
- **Component Rules:** - Use `Stitch.MapCanvas` for the primary theater of operations.
    - Use `Stitch.DataGrid` for resource monitoring.
    - All interactive elements must have a "processing" delay/animation to mimic a secure remote terminal.

### 6. GEOPOLITICAL LOGIC MODULES
- **Logic A:** "Influence vs. Kinetic" — Prioritize winning regions through economic pressure before deploying units.
- **Logic B:** "Fog of War" — Implement an uncertainty variable where data accuracy degrades over time if satellites are "jammed."
- **Logic C:** "The Neural Opponent" — The AI opponent must learn from player patterns stored in Firebase.

### 7. COMMANDS & PERMISSIONS
- **ALLOWED:** Create/Modify files in `/src`, Add Unit Tests, Update `package.json` for minor patches.
- **RESTRICTED:** No external API keys in code. No deletion of the `/archive` folder.
- **PROMPT ME:** If a change requires a major architectural pivot or a new paid dependency.

### 8. SELF-HEALING PROTOCOL
If a daily build fails, Jules must revert to the last stable commit in the /archive folder, log the error in ERROR_LOG.md, and attempt a different approach for the day's improvement.
