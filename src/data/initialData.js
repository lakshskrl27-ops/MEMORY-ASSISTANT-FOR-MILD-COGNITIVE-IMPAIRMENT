// Initial Dataset for Memory Assistant for Mild Cognitive Impairment (MCI)

export const initialPatientProfile = {
  id: "p1",
  name: "Eleanor Vance",
  email: "eleanor@example.com",
  age: 72,
  diagnosis: "Mild Cognitive Impairment (MCI) - Amnestic Type",
  stage: "Mild / Early Stage",
  caretakerName: "Dr. Sarah Jenkins (Primary) / David Vance (Son)",
  doctorContact: "+1 (555) 234-5678",
  address: "742 Evergreen Terrace, Maplewood",
  bloodGroup: "O+",
  allergies: "Penicillin",
  notes: "Responds very well to visual memory prompts and audio reminders. Enjoys gardening and classical music.",
  avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
};

export const initialCaretakerProfile = {
  id: "c1",
  name: "Dr. Sarah Jenkins",
  role: "Primary Healthcare Caretaker & Geriatric Specialist",
  email: "sarah.jenkins@healthcare.org",
  phone: "+1 (555) 890-1234",
  avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"
};

export const initialReminders = [
  {
    id: "rem-1",
    title: "Morning Hydration & Walk",
    time: "08:00 AM",
    date: new Date().toISOString().split('T')[0],
    category: "Health",
    repeat: "Daily",
    status: "completed", // "pending" | "completed" | "missed"
    completedAt: "08:15 AM",
    notes: "Drink 1 glass of warm water and take a 15-minute gentle walk in the garden."
  },
  {
    id: "rem-2",
    title: "Read Daily Newspaper / Book",
    time: "10:30 AM",
    date: new Date().toISOString().split('T')[0],
    category: "Cognitive",
    repeat: "Daily",
    status: "completed",
    completedAt: "10:45 AM",
    notes: "Keep brain active by reading morning news headlines."
  },
  {
    id: "rem-3",
    title: "Call Son David",
    time: "02:00 PM",
    date: new Date().toISOString().split('T')[0],
    category: "Social",
    repeat: "Daily",
    status: "pending",
    notes: "Weekly catch-up call with David about weekend family dinner."
  },
  {
    id: "rem-4",
    title: "Water the Balcony Plants",
    time: "05:00 PM",
    date: new Date().toISOString().split('T')[0],
    category: "Routine",
    repeat: "Daily",
    status: "pending",
    notes: "Water the roses and lavender on the garden porch."
  },
  {
    id: "rem-5",
    title: "Evening Memory Card Review",
    time: "07:30 PM",
    date: new Date().toISOString().split('T')[0],
    category: "Memory",
    repeat: "Daily",
    status: "pending",
    notes: "Review photos of family members in the Important Memories section."
  }
];

export const initialMedications = [
  {
    id: "med-1",
    name: "Donepezil (Aricept)",
    dosage: "10 mg - 1 Tablet",
    time: "08:00 AM",
    frequency: "Once Daily (Morning)",
    instructions: "Take with breakfast and full glass of water.",
    startDate: "2025-10-01",
    endDate: "2026-12-31",
    status: "taken", // "taken" | "pending" | "missed"
    takenAt: "08:10 AM",
    icon: "Pill"
  },
  {
    id: "med-2",
    name: "Multivitamin & Omega-3",
    dosage: "1 Capsule",
    time: "01:00 PM",
    frequency: "Once Daily (Lunchtime)",
    instructions: "Take right after lunch.",
    startDate: "2025-09-15",
    endDate: "2026-12-31",
    status: "taken",
    takenAt: "01:15 PM",
    icon: "Shield"
  },
  {
    id: "med-3",
    name: "Amlodipine (Blood Pressure)",
    dosage: "5 mg - 1 Tablet",
    time: "08:00 PM",
    frequency: "Once Daily (Night)",
    instructions: "Take before sleep.",
    startDate: "2025-08-01",
    endDate: "2026-12-31",
    status: "pending",
    icon: "Heart"
  }
];

export const initialAppointments = [
  {
    id: "apt-1",
    title: "Neurology Routine Follow-up",
    doctor: "Dr. Robert Vance, MD",
    date: "2026-08-20",
    time: "10:30 AM",
    location: "City General Medical Center, Suite 402",
    notes: "Bring updated medication list and cognitive tracking logs.",
    category: "Medical Checkup"
  },
  {
    id: "apt-2",
    title: "Optometry & Eye Exam",
    doctor: "Dr. Emily Zhang",
    date: "2026-08-28",
    time: "03:00 PM",
    location: "Maplewood Vision Care Center",
    notes: "Annual prescription lens check.",
    category: "Vision Care"
  },
  {
    id: "apt-3",
    title: "Physiotherapy & Memory Group",
    doctor: "Sarah Jenkins, PT",
    date: "2026-09-05",
    time: "11:00 AM",
    location: "Community Senior Wellness Hub",
    notes: "Group exercise session and cognitive stimulation exercises.",
    category: "Therapy"
  }
];

export const initialMemories = [
  {
    id: "mem-1",
    personName: "Maya Vance",
    relationship: "Granddaughter (Age 12)",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    importantInfo: "Maya loves painting watercolors and playing violin. She comes to visit every Sunday afternoon and brings freshly baked chocolate chip cookies.",
    tags: ["Family", "Granddaughter", "Sunday Visits"],
    favoriteMemory: "We baked blueberry pies together last summer in the kitchen."
  },
  {
    id: "mem-2",
    personName: "David Vance",
    relationship: "Son (Age 45)",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    importantInfo: "David is an Architect living in Westside. He calls every afternoon at 2:00 PM. He drives a blue sedan and helps manage household groceries.",
    tags: ["Family", "Son", "Calls Daily"],
    favoriteMemory: "David's graduation day from college where he received his master's degree."
  },
  {
    id: "mem-3",
    personName: "Whiskers",
    relationship: "Pet Cat (Tabby)",
    photo: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80",
    importantInfo: "Whiskers is 4 years old and loves sleeping on the sunny armchair by the living room window. He purrs when petted behind his left ear.",
    tags: ["Pet", "Cat", "Living Room"],
    favoriteMemory: "Adopted Whiskers from the animal shelter on Eleanor's 68th birthday."
  },
  {
    id: "mem-4",
    personName: "Home Garden Porch",
    relationship: "Favorite Place in House",
    photo: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=400&q=80",
    importantInfo: "The backyard garden features lavender, yellow roses, and red geraniums. Watering plants happens at 5:00 PM every evening.",
    tags: ["Home", "Gardening", "Hobby"],
    favoriteMemory: "Planted the yellow rose bushes with late husband Arthur in 2012."
  }
];

export const initialEmergencyContacts = [
  {
    id: "em-1",
    name: "Dr. Sarah Jenkins",
    relationship: "Primary Caregiver / Geriatric Specialist",
    phone: "+1 (555) 890-1234",
    alternatePhone: "+1 (555) 890-5678",
    email: "sarah.jenkins@healthcare.org",
    isPrimary: true
  },
  {
    id: "em-2",
    name: "David Vance",
    relationship: "Son (Local Contact)",
    phone: "+1 (555) 345-6789",
    alternatePhone: "+1 (555) 345-0000",
    email: "david.vance@email.com",
    isPrimary: false
  },
  {
    id: "em-3",
    name: "Maplewood Emergency Ambulance",
    relationship: "Emergency Response & Hospital",
    phone: "911",
    alternatePhone: "+1 (555) 911-0000",
    email: "emergency@maplewoodhealth.org",
    isPrimary: false
  }
];

export const initialExerciseHistory = [
  {
    id: "ex-1",
    date: "2026-08-10",
    exercise: "Word Recall",
    score: 80,
    total: 100,
    details: "Recalled 4 out of 5 words correctly."
  },
  {
    id: "ex-2",
    date: "2026-08-12",
    exercise: "Picture Matching",
    score: 90,
    total: 100,
    details: "Completed 6 card pairs in 42 seconds."
  },
  {
    id: "ex-3",
    date: "2026-08-14",
    exercise: "Word Recall",
    score: 100,
    total: 100,
    details: "Recalled all 5 words perfectly!"
  },
  {
    id: "ex-4",
    date: "2026-08-15",
    exercise: "Picture Matching",
    score: 85,
    total: 100,
    details: "Completed card matching in 50 seconds."
  }
];

export const initialAlerts = [
  {
    id: "alt-1",
    timestamp: "2026-08-15 08:45 PM",
    type: "Missed Medication", // "Missed Medication" | "Missed Reminder" | "Emergency SOS" | "System"
    severity: "warning",
    message: "Evening medication 'Amlodipine (Blood Pressure)' was not marked taken by 08:30 PM.",
    resolved: true,
    patientName: "Eleanor Vance"
  },
  {
    id: "alt-2",
    timestamp: "2026-08-16 11:00 AM",
    type: "Missed Reminder",
    severity: "info",
    message: "Morning reminder 'Water Balcony Plants' delayed.",
    resolved: false,
    patientName: "Eleanor Vance"
  }
];

export const initialMessages = [
  {
    id: "msg-1",
    sender: "caretaker",
    text: "Good morning Eleanor! How did you sleep today? Don't forget your morning walk in the garden.",
    timestamp: "08:05 AM",
    date: "Today"
  },
  {
    id: "msg-2",
    sender: "patient",
    text: "Good morning Dr. Sarah! I took my morning medication with breakfast and walked for 15 minutes.",
    timestamp: "08:20 AM",
    date: "Today"
  },
  {
    id: "msg-3",
    sender: "caretaker",
    text: "Wonderful job! Maya is excited to visit you this Sunday. Have a lovely morning!",
    timestamp: "08:25 AM",
    date: "Today"
  }
];
