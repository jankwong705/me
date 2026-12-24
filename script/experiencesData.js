// Experience data. Each entry is rendered by the shared <info-card> component.
export const experiences = [
    {
        title: "Junior Data Scientist",
        employer: "ThinkCol Transform Limited",
        location: "Remote",
        time: "Sep 2026 – Dec 2026",
        items: [
            "Developed multi-step LLM agents in Dify for a text-based psychological counseling service, combining LLM calls with Python nodes for parsing, validation and scoring",
            "Conducted error analysis on missed high-severity cases and redesigned the prompt with explicit decision criteria, improving detection on held-out conversations",
            "Built a Python evaluation harness with stratified splits, resumable batch replay and per-class regression gating, and used it to benchmark GEPA prompt optimization against hand-tuned prompts",
            "Engineered stateless handling of long conversations with rolling summaries, delta-only JSON outputs, quote verification and rule-based fallbacks"
        ]
    },
    {
        title: "Graduate Teaching Assistant",
        employer: "UC San Diego",
        location: "La Jolla, CA",
        time: "Apr 2026 – Dec 2026",
        items: [
            "Led weekly discussion sections of ~80 students for Intro to Research and Neurobiology of Cognition, designing review slides and practice questions, holding office hours and giving feedback on assessments"
        ]
    },
    {
        title: "Computer Science Tutor",
        employer: "UC San Diego",
        location: "La Jolla, CA",
        time: "April 2024 - Jun 2025",
        items: [
            "Provided clarification and support to about 200 students enrolled in courses “Theory of Computation” and “Advanced Data Structures” during office hours",
            "Evaluated students’ homework assignments and exams, offering detailed feedback to aid their understanding",
            "Participated in weekly meetings with the teaching team of 10 to discuss course progress and address challenges"
        ]
    },
    {
        title: "Undergraduate Research Assistant",
        employer: "UC San Diego LASR Lab",
        employerLink: "https://quote.ucsd.edu/lasr/",
        location: "La Jolla, CA",
        time: "Jan 2024 – Dec 2024",
        items: [
            "Co-authored a paper (accepted for publication in JASA) benchmarking OpenAI Whisper against 75 human transcribers on 300 English sentences from 20 US- and Spanish-accented speakers",
            "Built a Python scoring pipeline for target-word error rate (WER) across Whisper model sizes, comparing in-sentence audio with isolated-word segments excised from the same recordings",
            "Found that humans outperform Whisper on isolated words, suggesting that ASR models need more varied training data, including short utterances, to generalize across speakers and contexts"
        ]
    },
    {
        title: "Instructional Apprentice",
        employer: "UC San Diego",
        location: "La Jolla, CA",
        time: "September 2023 - December 2023",
        items: [
            "Assisted teaching assistants in hosting studio sessions for the “The Design of Everyday Things” course",
            "Evaluated student projects, providing constructive feedback to support their learning objectives",
            "Attended weekly meetings with the teaching team to assess course progress and identify areas for improvement"
        ]
    }
];
