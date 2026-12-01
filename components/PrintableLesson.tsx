import type { Lesson } from "@/lib/types";
import { Prose } from "@/components/Prose";
import { PrintMasthead } from "@/components/PrintMasthead";

// The paper version of a lesson, rendered alongside the interactive page
// but only visible when printing (see the .print-lesson / .print-key rules
// in app/globals.css and LessonPrintButtons).
//
//  - .print-lesson: a classroom worksheet. The reading, with each check-in
//    question printed as a numbered multiple-choice item with blank boxes
//    and no answer shown. This is also what a plain Ctrl+P / Cmd+P prints.
//  - .print-key: a separate answer key -- every question with the correct
//    letter, the answer text and the explanation. Only printed when someone
//    clicks "Print answer key", never alongside the worksheet.
const letter = (i: number) => String.fromCharCode(65 + i);

export function PrintableLesson({ lesson }: { lesson: Lesson }) {
  const questions = lesson.sections.flatMap((s) => (s.quiz ? [s.quiz] : []));
  let n = 0;

  return (
    <div className="print-sheet hidden print:block">
      <div className="print-lesson">
        <PrintMasthead kicker="Lesson" title={lesson.title} meta={[`${lesson.minutes} min read`]} />
        {questions.length > 0 && (
          <div className="print-fields mt-1 grid grid-cols-[3fr_1.4fr_1.4fr] gap-5 text-[9pt]">
            {["Name", "Date", "Class"].map((f) => (
              <p key={f} className="flex items-end gap-2">
                <span className="text-steel">{f}</span>
                <span className="mb-[2px] h-px flex-1 bg-black/60" />
              </p>
            ))}
          </div>
        )}

        {lesson.sections.map((section, i) => {
          const q = section.quiz;
          const num = q ? ++n : 0;
          return (
            <div key={i} className="mt-4">
              <Prose text={section.content} />
              {q && (
                <div className="print-question mt-4 px-4 py-3" style={{ breakInside: "avoid" }}>
                  <p className="font-semibold">
                    {num}. {q.question}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {q.options.map((opt, j) => (
                      <li key={j} className="flex gap-2">
                        <span aria-hidden="true">&#9744;</span>
                        <span>
                          {letter(j)}. {opt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}

        <p className="mt-8 text-[7.5pt] text-steel">From breakgroundu.com &middot; Free to print and share for classroom use.</p>
      </div>

      {questions.length > 0 && (
        <div className="print-key">
          <PrintMasthead
            kicker="Answer key"
            title={lesson.title}
            meta={[`${questions.length} question${questions.length === 1 ? "" : "s"}`, "For the teacher, not the student copy"]}
          />
          <ol className="mt-4 space-y-4">
            {questions.map((q, i) => (
              <li key={i} style={{ breakInside: "avoid" }}>
                <p className="font-semibold">
                  {i + 1}. {q.question}
                </p>
                <p className="mt-1">
                  <span className="font-semibold">Answer: {letter(q.answerIndex)}.</span> {q.options[q.answerIndex]}
                </p>
                {q.explanation && <p className="mt-1 text-sm">Why: {q.explanation}</p>}
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[7.5pt] text-steel">From breakgroundu.com</p>
        </div>
      )}
    </div>
  );
}
