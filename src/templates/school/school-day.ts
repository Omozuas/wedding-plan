/** Shared sample content for the three school templates. */
export type SchoolPhoto = { src: string; alt: string; focus?: string };

export const schoolDay = {
  name: "Westbrook Academy",
  short: "Westbrook",
  motto: "Curious. Kind. Courageous.",
  location: "Lekki, Lagos",
  founded: 1998,
  tagline: "Where bright minds become brave leaders.",
  intro:
    "From first steps in nursery to graduation day, we grow confident, creative thinkers in a school that feels like home.",
  phone: "+234 800 000 0000",
  email: "admissions@westbrook.example",
  photos: {
    campus: { src: "/photos/school/campus.jpg", alt: "The Westbrook main building at golden hour", focus: "center 40%" },
    lab: { src: "/photos/school/lab.jpg", alt: "Students in the science lab", focus: "center 35%" },
    students: { src: "/photos/school/students.jpg", alt: "Students laughing on campus steps", focus: "center 25%" },
    art: { src: "/photos/school/art.jpg", alt: "Children painting in the art studio", focus: "center 40%" },
    sports: { src: "/photos/school/sports.jpg", alt: "Athletics on the track at sunset", focus: "center 60%" },
    library: { src: "/photos/school/library.jpg", alt: "A teacher and students in the library", focus: "center 35%" },
  } satisfies Record<string, SchoolPhoto>,
  stats: [
    { value: 1800, suffix: "+", label: "Students" },
    { value: 120, suffix: "", label: "Teachers" },
    { value: 26, suffix: "", label: "Years of excellence" },
    { value: 98, suffix: "%", label: "University placement" },
  ],
  programmes: [
    { title: "Early Years", range: "Ages 2–5", text: "Play-led learning, story time and curious little explorers.", icon: "✦" },
    { title: "Primary", range: "Ages 6–11", text: "Strong foundations in literacy, numeracy, art and coding.", icon: "◆" },
    { title: "Secondary", range: "Ages 12–16", text: "Rigorous academics, labs, debate and leadership clubs.", icon: "▲" },
    { title: "Sixth Form", range: "Ages 16–18", text: "A-levels, mentoring and a clear path to top universities.", icon: "●" },
  ],
  events: [
    { day: "12", month: "Jan", title: "Open Day & campus tours", time: "9:00 AM" },
    { day: "28", month: "Jan", title: "Science & Innovation Fair", time: "11:00 AM" },
    { day: "14", month: "Feb", title: "Inter-house Sports Day", time: "8:30 AM" },
    { day: "05", month: "Mar", title: "Spring Concert & Art Show", time: "5:00 PM" },
  ],
  testimonials: [
    { quote: "My daughter runs to school every morning. The teachers genuinely see her.", name: "Mrs. Adaeze O.", role: "Parent, Year 4" },
    { quote: "The labs and mentors here pushed me further than I thought I could go.", name: "Tobi A.", role: "Alumnus, now at UCL" },
    { quote: "A rare place where results and character are taken equally seriously.", name: "Mr. Emeka N.", role: "Parent, Year 9" },
  ],
  staff: [
    { name: "Dr. Ifeoma Bello", role: "Head of School" },
    { name: "Mr. Samuel Ade", role: "Director of Studies" },
    { name: "Ms. Grace Okoro", role: "Head of Arts" },
    { name: "Coach Tunde Lawal", role: "Head of Sport" },
  ],
  announcement: "Admissions open for the 2027 / 2028 academic year — book a campus tour this month.",
  address: "14 Admiralty Way, Lekki Phase 1, Lagos",
  hours: "Mon – Fri · 7:30 AM – 4:30 PM",
  accreditations: ["Cambridge International", "WAEC Centre", "IB Candidate School", "ISO 9001", "CIS Member"],
  features: [
    { title: "Small classes", text: "An average of 18 learners per class so every child is known by name.", icon: "◐" },
    { title: "STEM & coding", text: "Robotics, 3D printing and computer science from Year 3 upward.", icon: "⌘" },
    { title: "Pastoral care", text: "Form tutors, counsellors and house mentors look after wellbeing.", icon: "♡" },
    { title: "Bilingual track", text: "French and Yoruba taught alongside English from the early years.", icon: "✎" },
    { title: "Safe campus", text: "Gated, CCTV monitored, with trained nurses and secure transport.", icon: "⬡" },
    { title: "Global pathways", text: "Offers from UK, US, Canadian and Nigerian universities every year.", icon: "✈" },
  ],
  facilities: [
    { title: "Science & innovation labs", text: "Biology, chemistry, physics and a maker space." },
    { title: "Library & learning commons", text: "20,000 titles, quiet pods and digital resources." },
    { title: "Sports complex", text: "Football pitch, 400m track, courts and an indoor pool." },
    { title: "Arts & music studios", text: "Painting, ceramics, a recording room and a 400-seat hall." },
  ],
  clubs: ["Robotics", "Debate", "Choir", "Chess", "Drama", "Coding", "Swimming", "Football", "Art Studio", "Model UN"],
  timetable: [
    { time: "7:30", title: "Arrival & breakfast club" },
    { time: "8:15", title: "Assembly & registration" },
    { time: "9:00", title: "Core lessons" },
    { time: "12:00", title: "Lunch & free play" },
    { time: "1:00", title: "Projects & electives" },
    { time: "3:00", title: "Clubs, sport & arts" },
    { time: "4:30", title: "Home time" },
  ],
  news: [
    { tag: "Achievement", date: "2 Dec", title: "Year 11 team wins national robotics final", text: "Our students beat 40 schools to take first place in Abuja." },
    { tag: "Campus", date: "24 Nov", title: "New innovation lab opens its doors", text: "A 3D-printing and electronics space for secondary students." },
    { tag: "Community", date: "11 Nov", title: "Harvest week raises ₦4.2m for charity", text: "Parents, pupils and staff came together for a record year." },
  ],
  steps: [
    { title: "Enquire", text: "Send us a short form or call the admissions office." },
    { title: "Tour", text: "Visit campus, meet teachers and see classes in action." },
    { title: "Assess", text: "A friendly entrance assessment and family conversation." },
    { title: "Enrol", text: "Receive your offer, complete forms and join the family." },
  ],
  fees: [
    { stage: "Early Years", range: "Ages 2–5", fee: "₦1.2m", note: "per term" },
    { stage: "Primary", range: "Ages 6–11", fee: "₦1.6m", note: "per term" },
    { stage: "Secondary", range: "Ages 12–16", fee: "₦2.1m", note: "per term" },
    { stage: "Sixth Form", range: "Ages 16–18", fee: "₦2.6m", note: "per term" },
  ],
  faqs: [
    { q: "What curriculum do you follow?", a: "A blend of the Nigerian and Cambridge curricula, with IB-style projects in the Sixth Form." },
    { q: "Is school transport available?", a: "Yes. Secure buses run across Lekki, Ikoyi, Victoria Island and Ajah with trained supervisors." },
    { q: "Do you offer scholarships?", a: "We award academic, sports and arts scholarships each year. Ask admissions for the criteria." },
    { q: "When can I book a tour?", a: "Tours run on weekdays and the first Saturday of each month. Book by phone or the form below." },
  ],
};

export type SchoolDay = typeof schoolDay;
