export interface ExaminationGroup {
  title: string
  examinations: string[]
}

export const examinationGroups: ExaminationGroup[] = [
  {
    title: 'General Ultrasound',
    examinations: [
      'Abdomen with pelvis',
      'TVS',
      'Follicular study',
      'Abdomen with PVR',
      'KUB',
      'KUB with PVR',
      'Chest',
      'Neurosonogram',
    ],
  },
  {
    title: 'Small Parts',
    examinations: [
      'Neck',
      'Thyroid',
      'Breast (single / both)',
      'Any swelling',
      'Perianal region',
      'Scrotum',
      'Limb (upper or lower limb)',
      'Penile USG',
      'Paediatric hip',
      'Knee USG',
      'Shoulder USG',
      'Elbow USG',
      'Ankle USG',
      'Achilles tendon integrity',
      'Foreign body detection',
      'Pleural effusion quantification / marking',
      'Varicose veins marking',
    ],
  },
  {
    title: 'Doppler',
    examinations: [
      'Upper limb / lower limb arterial or venous Doppler (single limb / both limbs)',
      'DVT detection',
      'Fetal Doppler',
      'AV fistula mapping',
      'AV fistula patency',
      'Renal Doppler study',
      'Carotid Doppler',
    ],
  },
  {
    title: 'Obstetrics',
    examinations: [
      'Early pregnancy',
      'NT scan',
      'TIFFA / Anomaly scan',
      'Obstetrics / Growth scan',
      'RPOC detection',
      'AFI quantification',
      'BPP',
    ],
  },
]