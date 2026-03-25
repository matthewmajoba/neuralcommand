# Project AEGIS Logic Engine - Modern Attrition Ruleset

## CORE DOCTRINE: "Influence vs. Kinetic"
- **Primary Objective:** Establish global dominance without triggering Mutually Assured Destruction (MAD).
- **Rule 1.1:** Direct kinetic strikes (missiles, ground invasions) heavily penalize the attacker's Economic Influence Index (ECO-IDX) due to international sanctions and trade disruption.
- **Rule 1.2:** "Soft Power" operations (cyber-attacks, election interference, infrastructure sabotage) yield higher strategic value with lower ECO-IDX penalties.
- **Rule 1.3:** A region is considered "controlled" when a faction maintains >75% economic dominance for 3 consecutive turns, regardless of military presence.

## MODIFIER: "Fog of War" & Telemetry Degradation
- **Rule 2.1:** All map telemetry and resource monitoring rely on the Orbital Comm Network (SAT-01).
- **Rule 2.2:** If SAT-01 status drops below 50% integrity (due to jamming, debris, or kinetic ASAT), all DataGrid values become estimates with a +/- 20% variance.
- **Rule 2.3:** MapCanvas visibility in "jammed" sectors degrades from high-fidelity vector to blocky, low-res approximations. Enemy unit movements in these sectors are delayed by 1 turn.

## CRISIS SCENARIO 001: "Submarine Cable Breach"
- **Trigger:** Random probability or targeted covert operation by "The Neural Opponent".
- **Effect:** Severs transatlantic data flow.
- **Impact on Logic:**
    - Instantly drops "Global Influence" (ECO-IDX) by 15% for all affected factions.
    - "Covert Assets" (NODE-X) in affected regions go completely OFFLINE.
    - Intelligence Feed updates for the affected region are delayed by 2 turns (simulating reliance on slower, backup satellite uplinks).
