import { FlaskConical, Activity, HeartPulse, Leaf, BookOpen, GraduationCap, Microscope, Stethoscope, Users, Award } from 'lucide-react';

export const institutionsData = {
  pharmacy: {
    title: "College of Pharmacy",
    subtitle: "Pioneering education in pharmaceutical sciences and modern drug development.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe668df9731?q=80&w=2070",
    about: "Our Pharmacy college is dedicated to producing top-tier pharmacists and researchers. We offer comprehensive programs including D.Pharm and B.Pharm, focusing on both the theoretical and highly practical aspects of medicinal chemistry, pharmacology, and drug formulation.",
    features: [
      { icon: Microscope, title: "Advanced Labs", desc: "State-of-the-art pharmaceutics and chemistry laboratories." },
      { icon: Award, title: "PCI Approved", desc: "Fully accredited by the Pharmacy Council of India." },
      { icon: Users, title: "Industry Tie-ups", desc: "Direct placement opportunities with top pharma companies." }
    ]
  },
  paramedical: {
    title: "Institute of Paramedical Sciences",
    subtitle: "Advanced training for crucial healthcare support and diagnostic roles.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070",
    about: "Paramedical professionals are the backbone of the medical industry. We offer specialized courses like BMLT and DMLT, training students in advanced diagnostics, pathology, and emergency medical services using modern clinical equipment.",
    features: [
      { icon: Activity, title: "Diagnostic Labs", desc: "Hands-on training with modern pathology equipment." },
      { icon: Stethoscope, title: "Clinical Rotations", desc: "Mandatory internships at multi-specialty hospitals." },
      { icon: Award, title: "Certified Courses", desc: "Recognized by state medical and paramedical boards." }
    ]
  },
  nursing: {
    title: "College of Nursing",
    subtitle: "Fostering compassionate care alongside clinical excellence.",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=2070",
    about: "Nursing is a noble profession that demands both empathy and rigorous medical knowledge. Our GNM and B.Sc. Nursing programs equip students with critical patient-care skills, surgical assistance training, and healthcare management abilities.",
    features: [
      { icon: HeartPulse, title: "Simulation Wards", desc: "Practice life-saving skills on advanced medical dummies." },
      { icon: Users, title: "Hospital Integration", desc: "Extensive real-world training in intensive care units." },
      { icon: Award, title: "INC Approved", desc: "Recognized by the Indian Nursing Council." }
    ]
  },
  ayurveda: {
    title: "Institute of Ayurveda",
    subtitle: "Bridging ancient traditional wisdom with modern medical science.",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070",
    about: "Rooted in thousands of years of traditional Indian medicine, our Ayurveda institute offers profound knowledge in holistic healing. Students learn the science of life, herbal medicine formulation, and therapeutic treatments alongside modern anatomical studies.",
    features: [
      { icon: Leaf, title: "Herbal Garden", desc: "Campus features a vast garden of rare medicinal plants." },
      { icon: Stethoscope, title: "Ayurvedic Hospital", desc: "In-house hospital for practical Panchakarma training." },
      { icon: Award, title: "NCISM Accredited", desc: "Fully approved by the Ministry of AYUSH." }
    ]
  },
  school: {
    title: "S.Tech Senior Secondary School",
    subtitle: "Building strong foundational knowledge from Nursery to 12th Grade.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2070",
    about: "Our school division is where the journey begins. We offer specialized streams in Science, Commerce, and Arts for senior secondary students, ensuring they are perfectly prepared for national-level entrance exams and future university success.",
    features: [
      { icon: BookOpen, title: "Board Curriculum", desc: "Strictly aligned with CBSE / RBSE guidelines." },
      { icon: Microscope, title: "STEM Focus", desc: "Dedicated robotics, physics, and computer science labs." },
      { icon: Users, title: "Holistic Growth", desc: "Strong emphasis on sports, NCC, and cultural activities." }
    ]
  },
  girls_college: {
    title: "Girls Degree College (B.Sc. / D.El.Ed.)",
    subtitle: "Empowering women through higher science education and teacher training.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070",
    about: "Dedicated exclusively to women's higher education, this college offers rigorous B.Sc. programs and D.El.Ed. (Teacher Training). We provide a safe, encouraging environment that empowers female students to become leaders in science and education.",
    features: [
      { icon: GraduationCap, title: "Women Empowerment", desc: "A secure, dedicated campus fostering female leadership." },
      { icon: BookOpen, title: "Teacher Training", desc: "Comprehensive pedagogy training for future educators." },
      { icon: Users, title: "Career Placement", desc: "Dedicated career counseling and placement cells." }
    ]
  }
};