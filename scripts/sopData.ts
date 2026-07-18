export const sops = [
  {
    title: "Machine Startup & Shutdown",
    description: "Procedure for safely starting up and shutting down production machinery at the start/end of a shift.",
    content: `1. Perform a visual inspection of the machine — check for loose parts, leaks, or visible damage.
2. Confirm all safety guards and emergency stop buttons are in place and functional.
3. Check lubrication levels and top up if below the minimum line.
4. Power on the machine and allow it to complete its warm-up cycle.
5. Run a test cycle with no material loaded to confirm normal operation.
6. Log the startup time, operator name, and any observations in the shift log.
7. Shutdown: complete the current cycle, do not stop mid-cycle unless it's an emergency.
8. Power down in the sequence specified by the machine manual.
9. Clean the work area and remove any scrap material.
10. Log shutdown time and hand over notes to the next shift if applicable.`,
  },
  {
    title: "Incoming Material Inspection",
    description: "Procedure for inspecting and approving raw materials or components upon delivery before they enter production.",
    content: `1. Verify the delivery matches the purchase order (quantity, part number, supplier).
2. Check the material's certificate of conformance / quality documentation, if required.
3. Visually inspect for damage, contamination, or defects.
4. Take a sample per the sampling plan and measure against spec.
5. If the sample passes: label the batch "Approved," update inventory system, move to storage.
6. If the sample fails: label the batch "Hold," notify the quality supervisor, document the deviation.
7. Record the inspection outcome, inspector name, and date in the quality log.`,
  },
  {
    title: "Quality Control Inspection (In-Process)",
    description: "Procedure for checking product quality at defined checkpoints during the production run.",
    content: `1. Pull a sample unit from the line at the defined checkpoint interval.
2. Measure the unit against the specification sheet.
3. Record measurements on the QC checklist.
4. If within tolerance: return sample to line, continue production.
5. If out of tolerance: stop the line, notify the shift supervisor immediately.
6. Quarantine all units produced since the last passing check.
7. Investigate root cause before resuming.
8. Document the deviation, corrective action taken, and resumption time.`,
  },
  {
    title: "Preventive Maintenance",
    description: "Scheduled maintenance procedure to keep equipment running reliably and prevent unplanned downtime.",
    content: `1. Refer to the maintenance schedule to confirm which tasks are due.
2. Ensure the machine is powered down and locked out per lockout/tagout (LOTO) procedure.
3. Perform the scheduled tasks: lubrication, filter replacement, belt tension check, calibration check, cleaning.
4. Inspect wear parts and flag any nearing end-of-life for replacement.
5. Replace or top up consumables as needed.
6. Remove lockout/tagout, restore power, run a test cycle to confirm normal operation.
7. Log the maintenance performed, parts used/replaced, and technician name.
8. If unresolved, tag the machine "Do Not Operate" and escalate to the maintenance supervisor.`,
  },
];