"""Original fictional teaching material. Reference links support concepts, not validation."""

from pydantic import BaseModel


class Source(BaseModel):
    title: str
    publisher: str
    url: str
    verified_on: str = "2026-12-13"


class Question(BaseModel):
    id: str
    prompt: str
    options: list[str]
    answer: int
    explanation: str
    skill: str


class Case(BaseModel):
    id: str
    title: str
    specialty: str
    minutes: int
    objective: str
    scenario: str
    questions: list[Question]
    sources: list[Source]


class Application(BaseModel):
    id: str
    name: str
    category: str
    status: str
    summary: str
    description: str
    version: str
    publisher: str = "Medical Intelligence Explore Lab"
    featured: bool = False
    tags: list[str]


APPS = [
    Application(
        id="clinical-rotation-coach",
        name="Clinical Rotation Coach",
        category="Medical education",
        status="working",
        version="0.1.0",
        featured=True,
        summary="Build clinical reasoning, one rotation at a time.",
        description="Practice five fictional scenarios and check your reasoning. "
        "Turn knowledge gaps into your next learning activity. Deterministic educational "
        "feedback, with progress saved to your demonstration profile.",
        tags=["Clinical reasoning", "M3 students", "5 cases"],
    ),
    Application(
        id="evidence-explorer",
        name="Evidence Explorer",
        category="Evidence & research",
        status="planned",
        version="Not released",
        summary="A future workspace for asking better evidence questions.",
        description="Planned exploration of evidence discovery and source comparison. "
        "Retrieval, citations and synthesis are not implemented in Phase 1.",
        tags=["Literature", "Source comparison"],
    ),
    Application(
        id="specialty-intelligence",
        name="Specialty Intelligence",
        category="Specialty insights",
        status="planned",
        version="Not released",
        summary="A future lens on the developments shaping your specialty.",
        description="Planned specialty-specific learning and intelligence experience. "
        "No live feeds, clinical guidance or model inference are available in Phase 1.",
        tags=["Specialty learning", "Research concept"],
    ),
]

CASES = [
    Case(
        id="deterioration",
        title="A change on the ward",
        specialty="Internal medicine",
        minutes=6,
        objective="Recognize deterioration and communicate urgency.",
        scenario="In this fictional ward simulation, a 64-year-old admitted with a suspected "
        "infection becomes newly confused. The simulated observations are temperature 39.1°C, "
        "heart rate 124/min, respiratory rate 28/min and blood pressure 88/54 mmHg. "
        "You are a third-year student working with a supervising resident.",
        questions=[
            Question(
                id="priority",
                prompt="What is the most appropriate student action?",
                options=[
                    "Wait for routine rounds",
                    "Urgently notify the supervising team "
                    "and activate the local escalation pathway",
                    "Document only",
                ],
                answer=1,
                skill="Escalation",
                explanation="New confusion and abnormal observations in a person with "
                "suspected infection warrant urgent assessment. A student should promptly "
                "involve the supervising clinical team and follow local escalation policy.",
            ),
            Question(
                id="handover",
                prompt="Which handover best conveys the concern?",
                options=[
                    "Something seems wrong",
                    "The patient has a fever",
                    "State the new "
                    "confusion, suspected infection and abnormal observations, "
                    "and explicitly request urgent review",
                ],
                answer=2,
                skill="Communication",
                explanation="A specific, structured handover conveys the change, relevant "
                "context and urgency. Include the observations and make a clear request.",
            ),
        ],
        sources=[
            Source(
                title="Managing suspected sepsis",
                publisher="NICE",
                url="https://www.nice.org.uk/guidance/ng253/chapter/Managing-suspected-sepsis",
            )
        ],
    ),
    Case(
        id="abdominal-pain",
        title="Following the pain",
        specialty="Surgery",
        minutes=5,
        objective="Connect a symptom pattern to a differential without premature closure.",
        scenario="A fictional 21-year-old describes pain that began near the umbilicus and "
        "later moved to the right lower abdomen. Nausea and a reduced appetite followed. "
        "The supervising clinician asks you to suggest a differential and explain your reasoning.",
        questions=[
            Question(
                id="pattern",
                prompt="Which condition belongs prominently in the differential?",
                options=["Appendicitis", "Isolated ankle sprain", "Seasonal allergic rhinitis"],
                answer=0,
                skill="Pattern recognition",
                explanation="Migration from central abdominal pain to the right lower "
                "abdomen is a recognized appendicitis symptom pattern. It raises suspicion; "
                "it does not establish the diagnosis.",
            ),
            Question(
                id="certainty",
                prompt="How should you present your conclusion?",
                options=[
                    "The symptom pattern proves the diagnosis",
                    "Appendicitis is a possibility; assessment must consider alternatives",
                    "No further assessment is needed",
                ],
                answer=1,
                skill="Diagnostic uncertainty",
                explanation="A pattern informs a differential. History, examination and "
                "supervised assessment are still needed to evaluate alternatives.",
            ),
        ],
        sources=[
            Source(
                title="Symptoms & Causes of Appendicitis",
                publisher="NIDDK",
                url="https://www.niddk.nih.gov/health-information/digestive-diseases/appendicitis/symptoms-causes",
            )
        ],
    ),
    Case(
        id="low-glucose",
        title="An unexpected pause",
        specialty="Family medicine",
        minutes=5,
        objective="Recognize a possible low-glucose symptom cluster and avoid assumptions.",
        scenario="During a fictional clinic visit, a 35-year-old taking insulin reports "
        "sudden shakiness, sweating and difficulty concentrating after missing lunch. "
        "You are with the supervising clinician. No glucose measurement has been obtained yet.",
        questions=[
            Question(
                id="concern",
                prompt="Which possibility should you raise promptly?",
                options=[
                    "Symptoms can safely be ignored",
                    "Hypoglycemia",
                    "A confirmed diagnosis of influenza",
                ],
                answer=1,
                skill="Pattern recognition",
                explanation="Shakiness, sweating and impaired concentration can occur with "
                "low blood glucose. Insulin use and a missed meal make this a relevant concern.",
            ),
            Question(
                id="assessment",
                prompt="Which reasoning step is best?",
                options=[
                    "Assume the glucose level from symptoms alone",
                    "Wait until the next visit",
                    "Alert the supervisor and support prompt assessment, including a glucose check",
                ],
                answer=2,
                skill="Escalation",
                explanation="Symptoms alone do not measure blood glucose. Prompt supervised "
                "assessment is needed; this exercise does not prescribe treatment.",
            ),
        ],
        sources=[
            Source(
                title="Low Blood Glucose (Hypoglycemia)",
                publisher="NIDDK",
                url="https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/low-blood-glucose-hypoglycemia",
            )
        ],
    ),
    Case(
        id="hand-hygiene",
        title="Between encounters",
        specialty="Patient safety",
        minutes=4,
        objective="Apply basic hand-hygiene principles in a simulated clinical setting.",
        scenario="In a fictional skills lab, you remove gloves after an examination. "
        "Your hands are visibly soiled. A peer suggests putting on fresh gloves "
        "and proceeding directly to the next simulated encounter.",
        questions=[
            Question(
                id="cleaning",
                prompt="Which hand-hygiene method fits this situation?",
                options=[
                    "Fresh gloves alone",
                    "Alcohol hand rub alone despite visible soil",
                    "Wash with soap and water",
                ],
                answer=2,
                skill="Infection prevention",
                explanation="CDC guidance recommends soap and water when hands are visibly "
                "soiled. The visible-soil detail determines the method in this scenario.",
            ),
            Question(
                id="gloves",
                prompt="What is the role of gloves in hand hygiene?",
                options=[
                    "Gloves do not replace hand hygiene",
                    "Gloves remove the need for hand hygiene",
                    "The same gloves can be reused between encounters",
                ],
                answer=0,
                skill="Infection prevention",
                explanation="Gloves are an additional protective measure. Hand hygiene "
                "remains necessary, including after glove removal.",
            ),
        ],
        sources=[
            Source(
                title="Clinical Safety: Hand Hygiene for Healthcare Workers",
                publisher="CDC",
                url="https://www.cdc.gov/clean-hands/hcp/clinical-safety/",
            )
        ],
    ),
    Case(
        id="consent",
        title="An introduction that matters",
        specialty="Professional practice",
        minutes=4,
        objective="Respect autonomy and make the student's role clear.",
        scenario="In a fictional teaching clinic, an adult with decision-making capacity "
        "is invited to have a student participate in a non-urgent examination. The person "
        "says they would prefer to see the supervising physician without a student present.",
        questions=[
            Question(
                id="response",
                prompt="Which response respects the person's choice?",
                options=[
                    "Insist that teaching requires participation",
                    "Acknowledge the preference and inform the supervisor",
                    "Proceed without discussing it",
                ],
                answer=1,
                skill="Patient autonomy",
                explanation="A person's choice about student involvement should be "
                "respected. Acknowledge it and arrange care with the supervising team.",
            ),
            Question(
                id="introduction",
                prompt="How should a student introduce their role?",
                options=[
                    "As the attending physician",
                    "Avoid mentioning student status",
                    "Clearly identify as a medical student and explain supervision",
                ],
                answer=2,
                skill="Communication",
                explanation="A clear introduction supports informed choice about "
                "student involvement. Do not misrepresent your role or level of responsibility.",
            ),
        ],
        sources=[
            Source(
                title="Medical Student Involvement in Patient Care",
                publisher="AMA",
                url="https://code-medical-ethics.ama-assn.org/ethics-opinions/medical-student-involvement-patient-care-0",
            )
        ],
    ),
]


def public_case(case: Case) -> dict:
    data = case.model_dump()
    for question in data["questions"]:
        del question["answer"]
        del question["explanation"]
    return data
