export interface ExaminationItem {
  name: string
  subcategories?: string[]
  subcategoryMode?: 'right-left-both'
}

export interface ExaminationGroup {
  title: string
  examinations: (string | ExaminationItem)[]
}

export const examinationGroups: ExaminationGroup[] = [
  {
    title: 'General Ultrasound',
    examinations: [
      'USG Abdomen & Pelvis',
      'USG Whole Abdomen with PVR',
      'USG Pelvis',
      'USG KUB',
      'USG KUB with PVR',
      'USG Chest',
    ],
  },

  {
    title: 'Small Parts Ultrasound',
    examinations: [
      {
        name: 'Sono Mammogram (Breast)',
        subcategories: ['Right', 'Left', 'Both'],
        subcategoryMode: 'right-left-both',
      },
      'Neck / Thyroid Ultrasound',
      'Swelling / Mass – Site',
      'Soft Tissue Ultrasound – Site',
      'Musculoskeletal (MSK) Ultrasound – Joint',
      'USG Scrotum',
      {
        name: 'Ocular Ultrasound (B-Scan)',
        subcategories: ['Right', 'Left', 'Both'],
        subcategoryMode: 'right-left-both',
      },
    ],
  },

  {
    title: 'Colour Doppler Studies',
    examinations: [
      {
        name: 'AV Fistula Doppler – Creation / Mapping – Site – Right / Left / Both',
        subcategories: ['Right', 'Left', 'Both'],
        subcategoryMode: 'right-left-both',
      },
      {
        name: 'AV Fistula Doppler – Patency Status – Site – Right / Left / Both',
        subcategories: ['Right', 'Left', 'Both'],
        subcategoryMode: 'right-left-both',
      },
      {
        name: 'Venous Doppler for Varicose Vein Detection – Right / Left / Both',
        subcategories: ['Right', 'Left', 'Both'],
        subcategoryMode: 'right-left-both',
      },
      {
        name: 'Colour Doppler Venous System – Upper Limb – Right / Left / Both',
        subcategories: ['Right', 'Left', 'Both'],
        subcategoryMode: 'right-left-both',
      },
      {
        name: 'Colour Doppler Verous System – Upper Limb – Right / Left / Both',
        subcategories: ['Right', 'Left', 'Both'],
        subcategoryMode: 'right-left-both',
      },
      {
        name: 'Venous Doppler for DVT Detection – Right / Left / Both',
        subcategories: ['Right', 'Left', 'Both'],
        subcategoryMode: 'right-left-both',
      },
    ],
  },

  {
    title: 'Elastography Studies',
    examinations: [
      'Liver FibroScan / Elastography',
      'Thyroid Elastography',
      'Breast Elastography',
    ],
  },

  {
    title: 'Ultrasound-Guided Procedures',
    examinations: [
      'USG-Guided FNAC',
      'USG-Guided Biopsy',
      'USG-Guided Ascitic / Pleural Diagnostic Tap',
      'USG-Guided Diagnostic Ascitic Fluid / Pleural Tapping',
      'USG-Guided Therapeutic Ascitic / Pleural Aspiration / Drainage',
    ],
  },

  {
    title: 'Fetal Medicine',
    examinations: [
      {
        name: 'Early Pregnancy Scan (1st Trimester)',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'Viability Scan',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'NT Scan',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'Early TIFFA (15–18 Weeks)',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'TIFFA Scan (19–22 Weeks)',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'Late TIFFA Scan',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'Fetal Echocardiography',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'Antenatal Scan',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'Amniotic Fluid Index (AFI)',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'Growth Scan',
        subcategories: ['Singleton', 'Twins'],
      },
      {
        name: 'Biophysical Profile (BPP)',
        subcategories: ['Singleton', 'Twins'],
      },
    ],
  },

  {
    title: 'Infertility Screening',
    examinations: [
      'Penile Ultrasound',
      'Follicular Study',
      'Additional Follicular Follow-up',
      'Infertility Female Package',
      'Infertility Male Package',
    ],
  },

  {
    title: 'Neonatal Ultrasound',
    examinations: [
      'Neurosonogram (NSG)',
      'Neonatal Hip Ultrasound',
    ],
  },
]
