import type { Assignment, Category, Magistrate } from '../models/load.models';

export const CATEGORIES: Category[] = [
  { id: 'penal', label: 'Pénal', color: '#ef4444' },
  { id: 'civil', label: 'Civil', color: '#3b82f6' },
  { id: 'commercial', label: 'Commercial', color: '#22c55e' },
  { id: 'social', label: 'Social', color: '#f59e0b' },
  { id: 'administratif', label: 'Administratif', color: '#a855f7' }
]

export const MAGISTRATES: Magistrate[] = [
  { id: 'jd', firstName: 'Jean', lastName: 'Dupont', isPolyvalent: false },
  { id: 'ml', firstName: 'Marie', lastName: 'Lambert', isPolyvalent: true },
  { id: 'pm', firstName: 'Paul', lastName: 'Martin', isPolyvalent: false },
  { id: 'sb', firstName: 'Sophie', lastName: 'Bernard', isPolyvalent: true },
  { id: 'lm', firstName: 'Luc', lastName: 'Moreau', isPolyvalent: false },
  { id: 'pl', firstName: 'Pierre', lastName: 'Leroy', isPolyvalent: false },
  { id: 'mg', firstName: 'Marc', lastName: 'Girard', isPolyvalent: true }
]

export const ASSIGNMENTS: Assignment[] = [
  // ─── 2021 - Période de test (1–2 catégories uniquement) ─────────────────────
  {
    id: 't2021-1',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2021-03-01',
    dateEnd: '2021-03-31'
  },
  {
    id: 't2021-2',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 1.0,
    dateStart: '2021-03-01',
    dateEnd: '2021-03-31'
  },

  // ─── 2022 - S1 ────────────────────────────────────────────────────────────
  {
    id: 'a1',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2022-01-03',
    dateEnd: '2022-06-30'
  },
  {
    id: 'a2',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2022-01-10',
    dateEnd: '2022-06-30'
  },
  {
    id: 'a3',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.4,
    dateStart: '2022-02-01',
    dateEnd: '2022-06-30'
  },
  {
    id: 'a4',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2022-01-17',
    dateEnd: '2022-06-30'
  },
  {
    id: 'a5',
    magistrateId: 'sb',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.5,
    dateStart: '2022-01-01',
    dateEnd: '2022-05-31'
  },
  {
    id: 'a6',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.5,
    dateStart: '2022-02-14',
    dateEnd: '2022-06-30'
  },
  {
    id: 'a7',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2022-03-01',
    dateEnd: '2022-06-30'
  },
  {
    id: 'a8',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2022-01-01',
    dateEnd: '2022-06-15'
  },
  {
    id: 'a9',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.7,
    dateStart: '2022-01-24',
    dateEnd: '2022-06-30'
  },
  {
    id: 'a10',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.3,
    dateStart: '2022-03-15',
    dateEnd: '2022-06-30'
  },

  // ─── 2022 - S2 ────────────────────────────────────────────────────────────
  {
    id: 'a11',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2022-07-01',
    dateEnd: '2022-12-31'
  },
  {
    id: 'a12',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2022-07-11',
    dateEnd: '2022-12-31'
  },
  {
    id: 'a13',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.4,
    dateStart: '2022-08-01',
    dateEnd: '2022-12-31'
  },
  {
    id: 'a14',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2022-07-04',
    dateEnd: '2022-11-30'
  },
  {
    id: 'a15',
    magistrateId: 'sb',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.5,
    dateStart: '2022-07-01',
    dateEnd: '2022-10-31'
  },
  {
    id: 'a16',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.5,
    dateStart: '2022-09-05',
    dateEnd: '2022-12-31'
  },
  {
    id: 'a17',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2022-08-22',
    dateEnd: '2022-12-31'
  },
  {
    id: 'a18',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2022-07-01',
    dateEnd: '2022-12-20'
  },
  {
    id: 'a19',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.7,
    dateStart: '2022-07-18',
    dateEnd: '2022-12-31'
  },
  {
    id: 'a20',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.3,
    dateStart: '2022-10-03',
    dateEnd: '2022-12-31'
  },

  // ─── 2023 - S1 ────────────────────────────────────────────────────────────
  {
    id: 'a21',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2023-01-02',
    dateEnd: '2023-06-30'
  },
  {
    id: 'a22',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2023-01-16',
    dateEnd: '2023-06-30'
  },
  {
    id: 'a23',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.4,
    dateStart: '2023-02-06',
    dateEnd: '2023-06-30'
  },
  {
    id: 'a24',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2023-01-09',
    dateEnd: '2023-05-31'
  },
  {
    id: 'a25',
    magistrateId: 'sb',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2023-01-23',
    dateEnd: '2023-06-30'
  },
  {
    id: 'a26',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.4,
    dateStart: '2023-03-01',
    dateEnd: '2023-06-30'
  },
  {
    id: 'a27',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2023-02-13',
    dateEnd: '2023-06-30'
  },
  {
    id: 'a28',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2023-01-01',
    dateEnd: '2023-06-16'
  },
  {
    id: 'a29',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.7,
    dateStart: '2023-01-09',
    dateEnd: '2023-06-30'
  },
  {
    id: 'a30',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.3,
    dateStart: '2023-04-03',
    dateEnd: '2023-06-30'
  },

  // ─── 2023 - S2 ────────────────────────────────────────────────────────────
  {
    id: 'a31',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2023-07-03',
    dateEnd: '2023-12-31'
  },
  {
    id: 'a32',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2023-07-17',
    dateEnd: '2023-12-31'
  },
  {
    id: 'a33',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.4,
    dateStart: '2023-08-14',
    dateEnd: '2023-12-31'
  },
  {
    id: 'a34',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2023-07-10',
    dateEnd: '2023-12-15'
  },
  {
    id: 'a35',
    magistrateId: 'sb',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.5,
    dateStart: '2023-07-01',
    dateEnd: '2023-11-30'
  },
  {
    id: 'a36',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.5,
    dateStart: '2023-09-11',
    dateEnd: '2023-12-31'
  },
  {
    id: 'a37',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2023-08-28',
    dateEnd: '2023-12-31'
  },
  {
    id: 'a38',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2023-07-01',
    dateEnd: '2023-12-22'
  },
  {
    id: 'a39',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.7,
    dateStart: '2023-07-24',
    dateEnd: '2023-12-31'
  },
  {
    id: 'a40',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.3,
    dateStart: '2023-10-09',
    dateEnd: '2023-12-31'
  },

  // ─── 2024 - Q1 ────────────────────────────────────────────────────────────
  {
    id: 'a41',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2024-01-01',
    dateEnd: '2024-01-31'
  },
  {
    id: 'a42',
    magistrateId: 'ml',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 0.5,
    dateStart: '2024-01-08',
    dateEnd: '2024-03-31'
  },
  {
    id: 'a43',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.3,
    dateStart: '2024-01-15',
    dateEnd: '2024-02-29'
  },
  {
    id: 'a44',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.2,
    dateStart: '2024-03-04',
    dateEnd: '2024-03-31'
  },
  {
    id: 'a45',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2024-01-01',
    dateEnd: '2024-02-15'
  },
  {
    id: 'a46',
    magistrateId: 'sb',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2024-01-22',
    dateEnd: '2024-03-31'
  },
  {
    id: 'a47',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.4,
    dateStart: '2024-02-05',
    dateEnd: '2024-03-31'
  },
  {
    id: 'a48',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2024-01-10',
    dateEnd: '2024-03-20'
  },
  {
    id: 'a49',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2024-01-01',
    dateEnd: '2024-03-31'
  },
  {
    id: 'a50',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.7,
    dateStart: '2024-01-03',
    dateEnd: '2024-03-31'
  },
  {
    id: 'a51',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.3,
    dateStart: '2024-01-17',
    dateEnd: '2024-03-31'
  },

  // ─── 2024 - Q2 ────────────────────────────────────────────────────────────
  {
    id: 'a52',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2024-04-02',
    dateEnd: '2024-06-30'
  },
  {
    id: 'a53',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2024-04-08',
    dateEnd: '2024-06-30'
  },
  {
    id: 'a54',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.4,
    dateStart: '2024-05-02',
    dateEnd: '2024-06-30'
  },
  {
    id: 'a55',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2024-03-18',
    dateEnd: '2024-06-30'
  },
  {
    id: 'a56',
    magistrateId: 'sb',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.5,
    dateStart: '2024-04-15',
    dateEnd: '2024-06-30'
  },
  {
    id: 'a57',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.5,
    dateStart: '2024-04-01',
    dateEnd: '2024-06-14'
  },
  {
    id: 'a58',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2024-04-22',
    dateEnd: '2024-06-30'
  },
  {
    id: 'a59',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2024-04-01',
    dateEnd: '2024-06-21'
  },
  {
    id: 'a60',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.7,
    dateStart: '2024-04-29',
    dateEnd: '2024-06-30'
  },
  {
    id: 'a61',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.3,
    dateStart: '2024-04-08',
    dateEnd: '2024-06-30'
  },

  // ─── 2024 - S2 ────────────────────────────────────────────────────────────
  {
    id: 'a62',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2024-07-01',
    dateEnd: '2024-12-31'
  },
  {
    id: 'a63',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2024-07-08',
    dateEnd: '2024-12-31'
  },
  {
    id: 'a64',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.4,
    dateStart: '2024-08-05',
    dateEnd: '2024-12-31'
  },
  {
    id: 'a65',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2024-07-15',
    dateEnd: '2024-12-20'
  },
  {
    id: 'a66',
    magistrateId: 'sb',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.5,
    dateStart: '2024-07-01',
    dateEnd: '2024-11-29'
  },
  {
    id: 'a67',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.5,
    dateStart: '2024-09-02',
    dateEnd: '2024-12-31'
  },
  {
    id: 'a68',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2024-07-22',
    dateEnd: '2024-12-31'
  },
  {
    id: 'a69',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2024-07-01',
    dateEnd: '2024-12-13'
  },
  {
    id: 'a70',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.7,
    dateStart: '2024-07-29',
    dateEnd: '2024-12-31'
  },
  {
    id: 'a71',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.3,
    dateStart: '2024-10-07',
    dateEnd: '2024-12-31'
  },

  // ─── 2025 - Q1 ────────────────────────────────────────────────────────────
  {
    id: 'a72',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2025-01-06',
    dateEnd: '2025-03-31'
  },
  {
    id: 'a73',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.4,
    dateStart: '2025-01-13',
    dateEnd: '2025-03-31'
  },
  {
    id: 'a74',
    magistrateId: 'ml',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.6,
    dateStart: '2025-02-03',
    dateEnd: '2025-03-31'
  },
  {
    id: 'a75',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2025-01-01',
    dateEnd: '2025-02-28'
  },
  {
    id: 'a76',
    magistrateId: 'sb',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.5,
    dateStart: '2025-01-20',
    dateEnd: '2025-03-31'
  },
  {
    id: 'a77',
    magistrateId: 'sb',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 0.5,
    dateStart: '2025-01-06',
    dateEnd: '2025-03-14'
  },
  {
    id: 'a78',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2025-01-27',
    dateEnd: '2025-03-31'
  },
  {
    id: 'a79',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2025-01-01',
    dateEnd: '2025-03-21'
  },
  {
    id: 'a80',
    magistrateId: 'mg',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.7,
    dateStart: '2025-02-10',
    dateEnd: '2025-03-31'
  },
  {
    id: 'a81',
    magistrateId: 'mg',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.3,
    dateStart: '2025-01-13',
    dateEnd: '2025-03-31'
  },

  // ─── 2025 - Q2 ────────────────────────────────────────────────────────────
  {
    id: 'a82',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2025-04-01',
    dateEnd: '2025-06-30'
  },
  {
    id: 'a83',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.5,
    dateStart: '2025-04-07',
    dateEnd: '2025-06-30'
  },
  {
    id: 'a84',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.5,
    dateStart: '2025-05-05',
    dateEnd: '2025-06-30'
  },
  {
    id: 'a85',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2025-04-14',
    dateEnd: '2025-06-27'
  },
  {
    id: 'a86',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.6,
    dateStart: '2025-04-01',
    dateEnd: '2025-06-30'
  },
  {
    id: 'a87',
    magistrateId: 'sb',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.4,
    dateStart: '2025-04-22',
    dateEnd: '2025-06-30'
  },
  {
    id: 'a88',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2025-04-01',
    dateEnd: '2025-06-20'
  },
  {
    id: 'a89',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2025-04-28',
    dateEnd: '2025-06-30'
  },
  {
    id: 'a90',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.8,
    dateStart: '2025-04-01',
    dateEnd: '2025-06-30'
  },
  {
    id: 'a91',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.2,
    dateStart: '2025-05-12',
    dateEnd: '2025-06-30'
  },

  // ─── 2026 - Q1 (données partielles — jusqu'à aujourd'hui) ─────────────────
  {
    id: 'a92',
    magistrateId: 'jd',
    categoryId: 'penal',
    contentieux: 'Correctionnel',
    etp: 1.0,
    dateStart: '2026-01-05',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a93',
    magistrateId: 'ml',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.6,
    dateStart: '2026-01-12',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a94',
    magistrateId: 'ml',
    categoryId: 'commercial',
    contentieux: 'Contrats',
    etp: 0.4,
    dateStart: '2026-02-02',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a95',
    magistrateId: 'pm',
    categoryId: 'civil',
    contentieux: 'Successions',
    etp: 1.0,
    dateStart: '2026-01-19',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a96',
    magistrateId: 'sb',
    categoryId: 'civil',
    contentieux: 'Famille',
    etp: 0.5,
    dateStart: '2026-01-01',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a97',
    magistrateId: 'sb',
    categoryId: 'social',
    contentieux: "Prud'hommes",
    etp: 0.5,
    dateStart: '2026-02-16',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a98',
    magistrateId: 'lm',
    categoryId: 'commercial',
    contentieux: 'Sociétés',
    etp: 1.0,
    dateStart: '2026-01-26',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a99',
    magistrateId: 'pl',
    categoryId: 'social',
    contentieux: 'Licenciements',
    etp: 1.0,
    dateStart: '2026-01-01',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a100',
    magistrateId: 'mg',
    categoryId: 'administratif',
    contentieux: 'Permis / Urbanisme',
    etp: 0.7,
    dateStart: '2026-03-02',
    dateEnd: '2026-04-30'
  },
  {
    id: 'a101',
    magistrateId: 'mg',
    categoryId: 'penal',
    contentieux: 'Assises',
    etp: 0.3,
    dateStart: '2026-01-07',
    dateEnd: '2026-04-30'
  }
]
