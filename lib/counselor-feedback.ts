// Choices for the counselor library feedback form. The form
// (components/CounselorFeedbackForm.tsx) and the API route
// (app/api/counselor-feedback/route.ts) both read these, so a value can't
// be accepted by one and missing from the other.

export const FEEDBACK_ROLES = [
  { value: "counselor", label: "School counselor" },
  { value: "cte_teacher", label: "CTE or CTAE teacher" },
  { value: "career_specialist", label: "Career specialist or coach" },
  { value: "administrator", label: "Administrator" },
  { value: "other", label: "Something else" },
] as const;

export const FEEDBACK_SECTIONS = [
  { value: "pathways", label: "Pathways" },
  { value: "lessons", label: "Lesson plans" },
  { value: "printables", label: "Printables" },
  { value: "families", label: "Family resources" },
  { value: "state_guides", label: "State field guides" },
  { value: "quiz", label: "Career quiz" },
  { value: "school_link", label: "School link" },
] as const;

export const FEEDBACK_USEFULNESS = [
  { value: "very", label: "Very useful" },
  { value: "somewhat", label: "Somewhat useful" },
  { value: "not_yet", label: "Not useful yet" },
  { value: "just_found", label: "I just found it" },
] as const;

export const FEEDBACK_LABEL: Record<string, string> = Object.fromEntries(
  [...FEEDBACK_ROLES, ...FEEDBACK_SECTIONS, ...FEEDBACK_USEFULNESS].map((o) => [o.value, o.label]),
);
