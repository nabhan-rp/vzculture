import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CULTURAL_HERITAGE_CATALOG,
  CULTURAL_STUDIES_CATALOG,
  CULTURE_PILLARS,
  LANGUAGE_FAMILY_CATALOG,
  SCRIPT_SYSTEMS,
  WORLD_REGIONS,
  calculateLanguageVitalityIndex,
  filterCulturalHeritage,
  filterCulturalStudies,
  formatAcademicCitation,
  tokenizeIntoSyllables,
  transliterateToArchipelagoScript,
} from './cultureEngine';

test('VZ Culture catalog covers all 5 official blueprint pillars and 5 world regions', () => {
  assert.equal(CULTURE_PILLARS.length, 5);
  assert.equal(WORLD_REGIONS.length, 5);
  assert.ok(CULTURAL_HERITAGE_CATALOG.length >= 9);

  for (const pillar of CULTURE_PILLARS) {
    const matches = filterCulturalHeritage(CULTURAL_HERITAGE_CATALOG, pillar.id, 'all', '');
    assert.ok(matches.length >= 1, `Expected at least 1 heritage entry for pillar ${pillar.id}`);
  }

  for (const region of WORLD_REGIONS) {
    const matches = filterCulturalHeritage(CULTURAL_HERITAGE_CATALOG, 'all', region.id, '');
    assert.ok(matches.length >= 1, `Expected at least 1 heritage entry for region ${region.id}`);
  }
});

test('filterCulturalHeritage filters by pillar, region, and free-text query', () => {
  const borobudur = filterCulturalHeritage(
    CULTURAL_HERITAGE_CATALOG,
    'history',
    'nusantara_sea',
    'Borobudur'
  );
  assert.equal(borobudur.length, 1);
  assert.equal(borobudur[0].accessionCode, 'VZC-2026-ID-01');

  const emptySearch = filterCulturalHeritage(
    CULTURAL_HERITAGE_CATALOG,
    'all',
    'all',
    'nonexistent_artifact_xyz_999'
  );
  assert.equal(emptySearch.length, 0);
});

test('filterCulturalStudies and formatAcademicCitation produce valid APA, MLA, Chicago, and BibTeX citations', () => {
  assert.equal(CULTURAL_STUDIES_CATALOG.length, 5);

  const publicSphereStudy = filterCulturalStudies(
    CULTURAL_STUDIES_CATALOG,
    'cultural_essay',
    'Ruang Publik'
  );
  assert.equal(publicSphereStudy.length, 1);

  const study = publicSphereStudy[0];
  const citationPayload = {
    author: study.authorName,
    year: study.publicationYear,
    title: study.titleId,
    source: study.referenceSource,
    url: `https://culture.vz.gay/studies#${study.slug}`,
  };
  const apa = formatAcademicCitation(citationPayload, 'APA');
  const mla = formatAcademicCitation(citationPayload, 'MLA');
  const chicago = formatAcademicCitation(citationPayload, 'CHICAGO');
  const bibtex = formatAcademicCitation(citationPayload, 'BIBTEX');

  assert.ok(apa.includes(`(${study.publicationYear})`));
  assert.ok(apa.includes('https://culture.vz.gay/studies'));
  assert.ok(mla.includes(study.referenceSource));
  assert.ok(chicago.includes(study.authorName));
  assert.ok(bibtex.startsWith('@article{vzculture_'));
});

test('tokenizeIntoSyllables and transliterateToArchipelagoScript convert Latin phrases into all 6 script systems', () => {
  assert.equal(SCRIPT_SYSTEMS.length, 6);

  const syllables = tokenizeIntoSyllables('Bhinneka Tunggal Ika');
  assert.ok(syllables.length >= 6);

  const jawa = transliterateToArchipelagoScript('Bhinneka Tunggal Ika', 'aksara_jawa');
  assert.equal(jawa.scriptId, 'aksara_jawa');
  assert.ok(jawa.transliteratedOutput.length > 0);
  assert.notEqual(jawa.transliteratedOutput, 'Bhinneka Tunggal Ika');
  assert.ok(jawa.phoneticIpa.startsWith('['));

  const sunda = transliterateToArchipelagoScript('Sunda Kalapa', 'aksara_sunda');
  assert.ok(sunda.transliteratedOutput.length > 0);

  const lontara = transliterateToArchipelagoScript('Sipakatau', 'lontara_bugis');
  assert.ok(lontara.transliteratedOutput.length > 0);

  const bali = transliterateToArchipelagoScript('Tri Hita Karana', 'aksara_bali');
  assert.ok(bali.transliteratedOutput.length > 0);

  const jawi = transliterateToArchipelagoScript('Budaya Nusantara', 'jawi_pegon');
  assert.ok(jawi.transliteratedOutput.length > 0);

  const ipa = transliterateToArchipelagoScript('Nusantara', 'ipa_phonetic');
  assert.ok(ipa.transliteratedOutput.startsWith('['));
});

test('calculateLanguageVitalityIndex computes UNESCO vitality score and classification accurately', () => {
  assert.equal(LANGUAGE_FAMILY_CATALOG.length, 4);

  const thriving = calculateLanguageVitalityIndex({
    intergenerationalTransmissionPct: 95,
    activeSpeakersCount: 1_500_000,
    digitalAndSchoolDocumentationPct: 90,
  });
  assert.ok(thriving.score >= 75);
  assert.equal(thriving.grade, 'thriving');

  const endangered = calculateLanguageVitalityIndex({
    intergenerationalTransmissionPct: 10,
    activeSpeakersCount: 50,
    digitalAndSchoolDocumentationPct: 15,
  });
  assert.ok(endangered.score < 25);
  assert.equal(endangered.grade, 'critically_endangered');
});
