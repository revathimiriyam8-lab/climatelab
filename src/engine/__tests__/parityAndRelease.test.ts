import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { calculateRadiativeForcing, runTwoBoxGreenhouseSimulation } from '../climateModels.ts';

test('TS engine evaluates shared TypeScript/Python parity fixtures finitely', () => {
  const raw = JSON.parse(
    fs.readFileSync(path.resolve('docs/science/PARITY_FIXTURES.json'), 'utf-8')
  );
  for (const c of raw.radiative_forcing_cases) {
    const rf = calculateRadiativeForcing(
      c.co2Ppm,
      c.ch4Ppb,
      c.n2oPpb,
      c.aerosolWm2,
      c.albedoDelta,
      c.ecsCelsius
    );
    assert.ok(Number.isFinite(rf.totalWm2));
  }
  const sim = runTwoBoxGreenhouseSimulation({
    co2Ppm: 560,
    ch4Ppb: 1925,
    n2oPpb: 336,
    aerosolForcingWm2: -0.4,
    albedoDelta: 0,
    ecsCelsius: 3.0,
    horizonYears: 50,
  });
  assert.equal(sim.series.length, 51);
});

import { runBiodiversityModel } from '../climateModels.ts';

test('property invariants hold across 25 deterministic CO2 and ECS combinations', () => {
  for (let i = 0; i < 25; i++) {
    const co2 = 300 + i * 35;
    const ecs = 1.5 + (i % 5) * 0.7;
    const rfLow = calculateRadiativeForcing(co2, 1900, 336, -0.4, 0, ecs);
    const rfHigh = calculateRadiativeForcing(co2 + 50, 1900, 336, -0.4, 0, ecs);
    assert.ok(rfHigh.co2Wm2 > rfLow.co2Wm2);
    const bio = runBiodiversityModel({ warmingC: 1.5 + (i % 4) * 0.5, habitatLossPct: 20, conservationProtectionPct: 30, oceanPhDrop: 0.2 });
    assert.ok(bio.meanSpeciesIndex >= 6 && bio.meanSpeciesIndex <= 100);
  }
});

import { runIntegratedScenario, STANDARD_BENCHMARK_SCENARIOS } from '../climateModels.ts';

test('scientific calculation benchmark completes 30 coupled scenario runs rapidly', () => {
  const start = performance.now();
  for (let i = 0; i < 10; i++) {
    for (const sc of STANDARD_BENCHMARK_SCENARIOS) {
      const out = runIntegratedScenario(sc);
      assert.ok(Number.isFinite(out.temp2100C));
    }
  }
  const elapsedMs = performance.now() - start;
  assert.ok(elapsedMs < 2000, `Benchmark exceeded 2000ms budget: ${elapsedMs}ms`);
});

test('docs/science/INDEX.md references valid documentation files on disk', () => {
  const indexText = fs.readFileSync(path.resolve('docs/science/INDEX.md'), 'utf-8');
  const matches = Array.from(indexText.matchAll(/\(([^)]+)\)/g)).map((m) => m[1]);
  assert.ok(matches.length >= 14);
  for (const rel of matches) {
    assert.equal(fs.existsSync(path.resolve('docs/science', rel)), true, `Missing doc: ${rel}`);
  }
});

import { CLIMATE_MODEL_VERSION, auditModelGovernanceRegistry, checkScientificArchitectureBoundaries, verifyReferenceFixtures } from '../climateModels.ts';

test('release gate: governance audit, reference fixtures, and architecture boundaries all pass', () => {
  assert.equal(CLIMATE_MODEL_VERSION, '1.1.0-edu');
  assert.equal(auditModelGovernanceRegistry().passed, true);
  assert.equal(verifyReferenceFixtures().passed, true);
  assert.equal(checkScientificArchitectureBoundaries().passed, true);
  assert.equal(fs.existsSync(path.resolve('docs/RELEASE_NOTES.md')), true);
});
