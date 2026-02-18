import * as React from 'react';
import { 
  BookOpen, 
  FlaskConical,
  Calculator,
  MessageSquare,
} from 'lucide-react';
import { CMSState } from './types';

export const SUBJECTS_LIST = [
  { id: 'maths', name: 'Mathematics', icon: <Calculator size={20} /> },
  { id: 'english-lang', name: 'English Language', icon: <MessageSquare size={20} /> },
  { id: 'english-lit', name: 'English Literature', icon: <BookOpen size={20} /> },
  { id: 'science', name: 'Science', icon: <FlaskConical size={20} /> },
];

export const INITIAL_CMS_STATE: CMSState = {
  "settings": {
    "siteName": "GoldMind Tuition",
    "logoUrl": "", 
    "primaryColor": "#FFB800",
    "secondaryColor": "#0F172A",
    "accentColor": "#F8FAFC",
    "contactEmail": "hello@goldmindtuition.co.uk",
    "contactPhone": "020 8123 4567",
    "address": "20 Swan Street, First Floor, Swan Buildings, Manchester, England, M4 5JW",
    "guaranteeText": "If your child does not achieve at least a Grade 5, we provide free support until they do.",
    "invertLogoInFooter": true,
    "videoSourceType": "youtube",
    "videoValue": "EGrfPMxC-vg",
    "netlifyWebhookUrl": ""
  },
  "pages": [
    {
      "id": "home",
      "slug": "/",
      "title": "Unlocking Potential Through Mindset-First Tuition",
      "subtitle": "Specialist online tutoring for GCSE Maths, English and Science. We don't just teach subjects; we build confident learners.",
      "content": "GCSEs are one of the most important academic milestones in a young person’s life — and also one of the most stressful. For many students, the challenge is not a lack of ability, but a lack of clarity, confidence, and consistent support.\n\nAt GoldMind Tuition, we provide expert-led tuition in the three core GCSE subjects — English, Maths and Science — delivered through a calm, structured, and psychologically informed approach designed to help students think clearly and perform at their best.\nThis is not rushed tutoring. This is not last-minute exam panic. This is intentional, outcome-driven academic support.\n\n**What Makes GoldMind Tuition Different**\n\nGoldMind Tuition is built on a simple but powerful principle: students learn best when they feel calm, supported, and clearly guided. Our teaching approach recognises that academic success is influenced by more than just textbooks; it is about mindset and confidence, clarity of explanation, and reduced cognitive overload.\n\nEvery session is designed to create the right conditions for learning. We break down the massive GCSE specifications into manageable, logically ordered \"mind-blocks\" that allow students to build mastery without the usual anxiety associated with these core subjects.",
      "isPublished": true
    },
    {
      "id": "about",
      "slug": "/about",
      "title": "The GoldMind Methodology",
      "subtitle": "Beyond standard tutoring: we build resilient, high-performing students.",
      "heroImage": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
      "content": "GoldMind Tuition was founded on a provide simple but powerful observation: most students don't fail because they lack intelligence; they fail because they lack **confidence** and **strategy**.\n\n**The Mindset-First Approach**\n\nStandard tutoring often focuses solely on content delivery. At GoldMind, we recognise that academic anxiety is a significant barrier to progress. Our methodology combines rigorous curriculum mastery with cognitive strategies designed to build learner autonomy.\n\n**Why Choose Us?**\n\n• **Specialist Pedagogy**: We only employ tutors who are subject matter experts with a proven track record in UK GCSE specifications.\n• **Structured Progression**: Every student follows a bespoke roadmap, with regular assessments to ensure they are on track for their target grade.\n• **Safe & Supportive**: Our online platform is designed to be a calm, professional environment where students feel comfortable asking questions and making the 'productive mistakes' necessary for growth.",
      "isPublished": true
    },
    {
      "id": "maths",
      "slug": "/mathematics",
      "title": "GCSE Mathematics Mastery",
      "subtitle": "Building numerical confidence and exam technique.",
      "heroImage": "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800",
      "content": "Mathematics is often the subject students fear the most. At GoldMind Tuition, we transform that fear into a sense of logic and control.\n\n**Our Mathematics Curriculum Focus**\n\nWe cover all major GCSE Mathematics components, including:\n\n• **Number & Algebra**: Mastering the foundations of equations, sequences, and numerical reasoning.\n• **Ratio, Proportion & Rates of Change**: Building the skills needed for real-world application and multi-step problems.\n• **Geometry & Measures**: Visualizing and calculating properties of shapes and spaces with precision.\n• **Probability & Statistics**: Learning to interpret data and understand uncertainty.\n\n**The GoldMind Maths Strategy**\n\nWe focus heavily on **\"Problem Solving & Reasoning.\"** Many students can do basic calculations but freeze when faced with a 5-mark worded question. We teach a specific **\"Decoding Framework\"** that helps students strip away the words to find the underlying math.",
      "isPublished": true
    },
    {
      "id": "english-lang",
      "slug": "/english-language",
      "title": "GCSE English Language",
      "subtitle": "Mastering analysis and creative writing.",
      "heroImage": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800",
      "content": "English Language is the qualification that unlocks almost every future path. We help students master the two core components: creative writing and non-fiction analysis.\n\n**Core Learning Objectives**\n\n• **Critical Reading**: Learning to identify implicit and explicit meanings in complex texts.\n• **Structural Analysis**: Understanding how writers use organization to influence the reader's emotions.\n• **Creative Expression**: Building a vocabulary that is sophisticated but functional, avoiding \"word salad\" in favor of impact.\n• **Transactional Writing**: Mastering the art of persuasion, argument, and formal communication.\n\n**Breaking the 'Vague' Barrier**\n\nMany students find English frustrating because it feels \"subjective.\" We provide a rigid, scientific structure for analysis (**Point, Evidence, Analysis, Zoom, Effect**) that ensures every answer they write earns marks against the examiner's rubric.",
      "isPublished": true
    },
    {
      "id": "english-lit",
      "slug": "/english-literature",
      "title": "GCSE English Literature",
      "subtitle": "Deep dives into classic and modern texts.",
      "heroImage": "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=800",
      "content": "GCSE English Literature is about more than just reading books—it is about understanding the human condition, historical context, and the power of metaphor.\n\n**Text Mastery Specialisms**\n\nWe provide specialist support for:\n\n• **Shakespeare**: Decoding the language of Macbeth, Romeo & Juliet, and The Tempest.\n• **The 19th Century Novel**: Deep dives into Dickens, Brontë, and Stevenson.\n• **Modern Texts**: Exploring An Inspector Calls, Blood Brothers, and Lord of the Flies.\n• **Poetry Power & Conflict**: Comparative analysis of anthology poems.\n\n**Our Literature Methodology**\n\nWe move beyond plot summaries. We teach students how to weave **\"Context\"** and **\"Writer's Intent\"** into their essays seamlessly. This is the difference between a Grade 4 and a Grade 7+.",
      "isPublished": true
    },
    {
      "id": "science",
      "slug": "/science",
      "title": "GCSE Science Specialist",
      "subtitle": "Biology, Chemistry, and Physics simplified.",
      "heroImage": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800",
      "content": "Science can feel overwhelming because of the sheer volume of facts students are expected to memorize. GoldMind Science focuses on **\"Big Picture Understanding\"**—connecting the dots between Biology, Chemistry, and Physics.\n\n**Curriculum Coverage**\n\n• **Biology**: From cellular structures to the complexity of ecosystems and human health.\n• **Chemistry**: Understanding the periodic table, chemical bonding, and quantitative analysis.\n• **Physics**: Mastering energy, forces, electricity, and the laws of the universe.\n\n**The 'Required Practical' Advantage**\n\nA significant portion of exam marks come from understanding experiments. We use virtual simulations and detailed **\"Methodology Deconstructions\"** to ensure students are fully prepared for practical-based questions.",
      "isPublished": true
    },
    {
      "id": "resources",
      "slug": "/resources",
      "title": "The Resource Library",
      "subtitle": "Evidence-based tools for structured revision.",
      "heroImage": "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800",
      "content": "GoldMind Tuition provides a comprehensive suite of learning materials designed to bridge the gap between classroom teaching and independent study.\n\n**Integrated Learning Tools**\n\nOur resources aren't just worksheets; they are integrated components of our 'Mindset-First' path. \n\n• **Free Diagnostic Tools**: Use our baseline assessment guides to identify exactly where your child stands today.\n• **Premium Revision Packs**: Developed by curriculum leads to focus on high-yield exam topics and mark-maximization strategies.\n• **Active Recall Materials**: Transition away from passive reading with our structured prompt sheets and practice drills.",
      "isPublished": true
    }
  ],
  "legalPages": [
    { 
      "id": "privacy", 
      "title": "Privacy Policy", 
      "subtitle": "How we handle your data", 
      "content": "This Privacy Policy explains how Blake Partnership Group Ltd (trading as GoldMind Tuition) collects, uses, and protects your personal data.\n\n**1. Information We Collect**\nWe collect information necessary to provide our tuition services, including:\n• Parent/Guardian contact details (Name, Email, Phone).\n• Student information (Name, Year Group, Academic History).\n• Billing information via our secure payment processor, Stripe.\n\n**2. How We Use Your Data**\nWe process data under the legal basis of **Contractual Necessity** to deliver our services and **Legitimate Interest** to improve student outcomes.\n\n**3. Data Storage and Security**\nYour data is stored securely on encrypted servers. We retain student records for as long as necessary to provide educational support or as required by UK law.\n\n**4. Your Rights**\nYou have the right to access, correct, or request the deletion of your personal data." 
    },
    { 
      "id": "terms", 
      "title": "Terms & Conditions", 
      "subtitle": "The rules of our service", 
      "content": "By enrolling in any GoldMind Tuition programme, you agree to the following terms and conditions.\n\n**1. Tuition Sessions**\nAll sessions are conducted online via our secure learning platform. It is the responsibility of the parent/student to ensure a stable internet connection.\n\n**2. Cancellations & Rescheduling**\nWe require a minimum of 24 hours' notice for any session cancellation. Failure to provide notice may result in the session being charged in full.\n\n**3. Payment Terms**\nTuition fees are payable in advance of the session or as part of a recurring monthly subscription." 
    },
    { 
      "id": "guarantee", 
      "title": "Our GCSE Progress Guarantee", 
      "subtitle": "Results You Can Trust", 
      "content": "At GoldMind Tuition, we understand one simple truth:\nParents don’t want promises — they want results.\n\nThat’s why we confidently offer a **minimum 2-grade improvement guarantee**, or achievement of at least a **Grade 5 at GCSE**, when our programme is followed as intended.\n\nThis guarantee is not based on hope or shortcuts. It is grounded in:\n• Structured teaching\n• Calm, focused learning environments\n• Exam-board aligned content\n• Consistent attendance\n• And the GoldMind Teaching System, which prioritises clarity over pressure\n\n**How the Guarantee Works**\n\nBefore tuition begins, we:\n1. Review teacher-provided attainment data (where available)\n2. Conduct an internal GoldMind assessment\n3. Establish a verified baseline level\n\nThis ensures that progress is measured fairly, transparently, and professionally.\n\n**What We Guarantee**\n\nIf your child:\n• Attends sessions consistently\n• Engages appropriately in lessons\n• Completes reasonable assigned tasks\n• Follows the agreed learning plan\n\nThen we guarantee one of the following outcomes:\n• A minimum improvement of **two GCSE grade boundaries**, or\n• Achievement of **Grade 5 or above** in the supported subject(s)\n\n**Why We Can Make This Promise**\n\nMost students don’t struggle because they lack ability.\nThey struggle because they are overwhelmed, unclear, or poorly supported.\n\nGoldMind Tuition removes noise, confusion, and panic — replacing it with:\n• Calm authority\n• Clear explanations\n• Structured progress\n• Predictable improvement\n\n**Important Notes**\n• The guarantee applies to students enrolled for a minimum agreed programme length\n• It does not apply where attendance or engagement requirements are not met\n• Full terms are outlined in our Terms & Conditions\n\nThis is not pressure-based tutoring.\nThis is deliberate, structured progress — **guaranteed**." 
    },
    { 
      "id": "gdpr", 
      "title": "GDPR Statement", 
      "subtitle": "Compliance and protection", 
      "content": "Blake Partnership Group Ltd acts as the data controller for all personal information processed by GoldMind Tuition.\n\n**1. Data Transparency**\nWe only collect data that is strictly necessary for the delivery of our educational services. \n\n**2. Legal Basis for Processing**\nWe process data under the basis of \"Contractual Necessity\" and \"Legitimate Interest\"." 
    },
    { 
      "id": "safeguarding", 
      "title": "Safeguarding Policy", 
      "subtitle": "Protecting our students", 
      "content": "GoldMind Tuition is committed to safeguarding and promoting the welfare of children and young people.\n\n**1. Safer Recruitment**\nEvery tutor at GoldMind Tuition undergoes a rigorous vetting process, including an Enhanced DBS check.\n\n**2. Online Safety Protocols**\n• All tuition sessions are recorded for safeguarding and quality assurance purposes.\n• Tutors and students are required to maintain professional boundaries at all times." 
    }
  ],
  "enquiries": [],
  "bookings": [],
  "testimonials": [
    { 
      "id": "t1", 
      "name": "Lisa P", 
      "role": "PARENT OF YEAR 11 STUDENT",
      "text": "My son met his tutor for the first time yesterday for English language and literature. He feels at ease with this tutor hence we have booked future sessions.",
      "rating": 5,
      "subject": "English"
    },
    { 
      "id": "t2", 
      "name": "Nafisa A", 
      "role": "YEAR 11 STUDENT",
      "text": "Best tutorial and mind mapping, Mr Blake helped me to prioritise my points and supported with me good ideas to use in my health promotion up coming event. I think I will arrange next time tutoring definitely! Thank you so much",
      "rating": 5,
      "subject": "General"
    },
    { 
      "id": "t3", 
      "name": "Beatrice K", 
      "role": "PARENT OF YEAR 10 PARENT",
      "text": "It's only the start of the tutoring to be precise 2 lessons. The start hasn't disappointed at all. The energy, confidence and enthusiasm Mr Blake has in teaching English is tremendous and infectious. He has involved all of us. My son who has always shown less interest in extra lessons especially at home taking his free time, now feels the wait for the next lesson is too long and we both can't wait to see the difference it makes in his grades. Thank you Mr Blake for loving what you do and being able to share it with others un conditionally. Beatrice.",
      "rating": 5,
      "subject": "English"
    },
    { 
      "id": "t4", 
      "name": "Shakira M", 
      "role": "PARENT OF YEAR 7 PARENT",
      "text": "Mr Blake is a very good Tutor. He has great mastery of English language. My children find him very friendly and approachable. I recommend him warmly.",
      "rating": 5,
      "subject": "English"
    },
    { 
      "id": "t5", 
      "name": "Caroline M", 
      "role": "PARENT OF YEAR 9 PARENT",
      "text": "Our son has just had his 3rd lesson with Mr Blake and he (and us) couldn't be happier. Our son suffers with anxiety so finding someone he feels comfortable with was essential. He was relaxed with Mr Blake from the first lesson and is enjoying learning again!",
      "rating": 5,
      "subject": "English"
    }
  ],
  "stats": [
    { "id": "s1", "label": "Avg. Grade Jump", "value": "2.1" },
    { "id": "s2", "label": "Success Rate", "value": "98%" },
    { "id": "s3", "label": "Vetted Tutors", "value": "100%" },
    { "id": "s4", "label": "Student Satisfaction", "value": "4.9/5" }
  ],
  "benefits": [
    {
      "id": "b1",
      "title": "Mindset-First Pedagogy",
      "description": "We address academic anxiety before content delivery, ensuring students are in the optimal state for learning.",
      "iconName": "Brain"
    },
    {
      "id": "b2",
      "title": "Subject Specialists",
      "description": "Every tutor is a verified expert in their specific GCSE specification, not a generalist.",
      "iconName": "Award"
    },
    {
      "id": "b3",
      "title": "Structured Roadmaps",
      "description": "No 'random' tutoring. Every student follows a bespoke 12-week path with clear milestones.",
      "iconName": "TrendingUp"
    }
  ],
  "faqs": [],
  "resources": [
    {
      "id": "r1",
      "title": "GCSE Maths Formula Sheet",
      "type": "PDF",
      "size": "1.2MB",
      "desc": "A comprehensive guide to all formulas needed for AQA and Edexcel Higher tier.",
      "isPremium": false,
      "fileUrl": ""
    }
  ],
  "pricing": [
    {
      "id": "s-maths",
      "category": "standard",
      "name": "GCSE Maths – Standard",
      "price": "£120",
      "period": "4 Sessions | Group of 10–14 students",
      "desc": "Designed for students who understand GCSE Maths in parts but lack confidence. Lessons are calm, structured, and methodical, helping students reduce panic and apply methods accurately.",
      "features": ["4 live GCSE Maths sessions", "Small group size (10–14 students)", "Step-by-step explanations of core topics", "Focus on method, accuracy, and exam marks", "Exam board–aligned content", "Calm, distraction-free environment", "Delivered using the GoldMind Teaching System"],
      "cta": "Enrol Now",
      "popular": true,
      "stripeUrl": "https://buy.stripe.com/00w5kvdubcio1XbgQ30Fi00"
    },
    {
      "id": "s-eng-lang",
      "category": "standard",
      "name": "GCSE English Language – Standard",
      "price": "£120",
      "period": "4 Sessions | Group of 10–14 students",
      "desc": "A structured programme focused on clarity of thought, writing control, and exam technique. Move from vague answers to clear, purposeful responses with confidence.",
      "features": ["4 live English Language sessions", "Group size: 10–14 students", "Reading comprehension strategies", "Writing structure and technical accuracy", "Question deconstruction and planning", "Mark scheme awareness", "Calm, confidence-led teaching"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/00w5kvdubcio1XbgQ30Fi00"
    },
    {
      "id": "s-eng-lit",
      "category": "standard",
      "name": "GCSE English Literature – Standard",
      "price": "£120",
      "period": "4 Sessions | Group of 10–14 students",
      "desc": "Breaks Literature down into manageable parts. Helping students who feel overwhelmed by texts, quotations, or essay writing turn ideas into exam-ready responses.",
      "features": ["4 live Literature sessions", "Group size: 10–14 students", "Clear explanation of themes and characters", "Quotation selection and integration", "Structured essay planning", "Exam-focused analysis", "GoldMind clarity-first approach"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/00w5kvdubcio1XbgQ30Fi00"
    },
    {
      "id": "s-sci",
      "category": "standard",
      "name": "GCSE Science – Standard",
      "price": "£120",
      "period": "4 Sessions | Group of 10–14 students",
      "desc": "Supports students across Biology, Chemistry and Physics by simplifying complex ideas. Lessons prioritise clarity, recall, and application rather than memorisation.",
      "features": ["4 live Science sessions", "Group size: 10–14 students", "Core concept clarification", "Scientific vocabulary support", "Exam-style question practice", "Structured explanations", "Reduced cognitive overload"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/00w5kvdubcio1XbgQ30Fi00"
    },
    {
      "id": "e-maths",
      "category": "enhanced",
      "name": "GCSE Maths – Enhanced",
      "price": "£144",
      "period": "4 Sessions | Group of 5–8 students",
      "desc": "Premium small-group programme for students who need closer guidance and frequent feedback. Ideal for targeted correction and steady progress.",
      "features": ["4 live Maths sessions", "Smaller group size (5–8 students)", "Increased tutor interaction", "Immediate feedback and correction", "Targeted exam technique", "Calm, focused learning environment"],
      "cta": "Enrol Now",
      "popular": true,
      "stripeUrl": "https://buy.stripe.com/6oUeV5bm30zGgS58jx0Fi03"
    },
    {
      "id": "e-eng-lang",
      "category": "enhanced",
      "name": "GCSE English Language – Enhanced",
      "price": "£144",
      "period": "4 Sessions | Group of 5–8 students",
      "desc": "Personalised support for students needing extra guidance with writing, comprehension, or timing. Deeper feedback and greater participation.",
      "features": ["4 live sessions", "Group size: 5–8 students", "Writing refinement and feedback", "Reading strategy coaching", "Exam question breakdown", "Higher level of interaction"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/6oUeV5bm30zGgS58jx0Fi03"
    },
    {
      "id": "e-eng-lit",
      "category": "enhanced",
      "name": "GCSE English Literature – Enhanced",
      "price": "£144",
      "period": "4 Sessions | Group of 5–8 students",
      "desc": "Ideal for students needing structured discussion to improve analytical writing. Closely supports essay planning and interpretation.",
      "features": ["4 live Literature sessions", "Group size: 5–8 students", "Guided analysis and discussion", "Essay structure refinement", "Quotation mastery", "Verbal feedback and support"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/6oUeV5bm30zGgS58jx0Fi03"
    },
    {
      "id": "e-sci",
      "category": "enhanced",
      "name": "GCSE Science – Enhanced",
      "price": "£144",
      "period": "4 Sessions | Group of 5–8 students",
      "desc": "Offers closer tutor support for students who find Science content challenging or struggle to apply knowledge in exams.",
      "features": ["4 live Science sessions", "Group size: 5–8 students", "Concept reinforcement", "Exam application practice", "Personalised clarification", "Calm, structured delivery"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/6oUeV5bm30zGgS58jx0Fi03"
    },
    {
      "id": "m-2s",
      "category": "multi",
      "name": "GCSE 2 Subjects – Standard",
      "price": "£232",
      "period": "8 Sessions | Group of 10–14 students",
      "desc": "Balanced option for students needing support across two subjects. Builds routine, confidence, and academic consistency.",
      "features": ["8 live sessions total", "Choose any 2 subjects", "Group size: 10–14 students", "Structured weekly timetable", "Exam-aligned teaching", "Confidence-building environment"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/cNi28j3TB5U01Xb7ft0Fi08"
    },
    {
      "id": "m-2e",
      "category": "multi",
      "name": "GCSE 2 Subjects – Enhanced",
      "price": "£276",
      "period": "8 Sessions | Group of 5–8 students",
      "desc": "Enhanced support across two subjects with smaller groups and greater tutor access.",
      "features": ["8 live sessions", "Choose any 2 subjects", "Group size: 5–8 students", "Increased tutor attention", "Personalised feedback", "Structured progress tracking"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/3cI3cnbm34PWeJX43h0Fi06"
    },
    {
      "id": "m-3s",
      "category": "multi",
      "name": "GCSE 3 Subjects – Standard",
      "price": "£336",
      "period": "12 Sessions | Group of 10–14 students",
      "desc": "Comprehensive academic support package designed to stabilise performance across three core subjects.",
      "features": ["12 live sessions", "Choose any 3 subjects", "Group size: 10–14 students", "Strong learning routine", "Exam-focused instruction", "Calm, structured approach"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/6oU7sDbm30zGeJX9nB0Fi09"
    },
    {
      "id": "m-3e",
      "category": "multi",
      "name": "GCSE 3 Subjects – Enhanced",
      "price": "£396",
      "period": "12 Sessions | Group of 5–8 students",
      "desc": "For students needing focused attention across multiple subjects with maximum engagement and accountability.",
      "features": ["12 live sessions", "Choose any 3 subjects", "Group size: 5–8 students", "Targeted academic support", "Reduced overwhelm", "Greater accountability"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/4gMaEP0Hp96catHbvJ0Fi05"
    },
    {
      "id": "m-4s",
      "category": "multi",
      "name": "GCSE 4 Subjects – Standard",
      "price": "£432",
      "period": "16 Sessions | Group of 10–14 students",
      "desc": "Complete coverage of all four core subjects, providing structure, consistency, and total academic stability.",
      "features": ["16 live sessions", "All 4 subjects included", "Group size: 10–14 students", "Full curriculum coverage", "Predictable weekly rhythm", "Exam-aligned delivery"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/eVq14fgGn0zGgS50R50Fi07"
    },
    {
      "id": "m-4e",
      "category": "multi",
      "name": "GCSE 4 Subjects – Enhanced",
      "price": "£504",
      "period": "16 Sessions | Group of 5–8 students",
      "desc": "Our most comprehensive and premium package, offering maximum focus and support across all four core subjects.",
      "features": ["16 live sessions", "All 4 subjects", "Group size: 5–8 students", "High tutor-to-student ratio", "Personalised guidance", "GoldMind system throughout"],
      "cta": "Enrol Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/7sY8wH61J5U01Xb57l0Fi04"
    },
    {
      "id": "custom",
      "category": "custom",
      "name": "GENERAL SERVICE – CUSTOM PLAN",
      "price": "Bespoke",
      "period": "Sessions: To be agreed",
      "desc": "A bespoke tuition service tailored to your child’s specific academic needs, timeline, and goals.",
      "features": ["Custom subject support", "Flexible structure", "Diagnostic assessment", "Personal learning plan", "Ongoing review and adaptation", "GoldMind Teaching System applied"],
      "cta": "Pay Now",
      "popular": false,
      "stripeUrl": "https://buy.stripe.com/4gM00b0Hp1DK31fbvJ0Fi02"
    }
  ]
};
