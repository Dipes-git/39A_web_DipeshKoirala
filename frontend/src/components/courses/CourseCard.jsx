import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import MaterialUploader from "./MaterialUplaoder";
import EnrolledList from "./Enrolllist";
import { materialUrl } from "../../api/courses";
export default function CourseCard({
  course,
  isAdmin,
  onToggleEnroll,
  onEdit,
  onDelete,
  onMaterialChange,
}) {
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [showStudents, setShowStudents] = useState(false);
  async function handleToggle() {
    setBusy(true);
    try {
      await onToggleEnroll(course);
    } finally {
      setBusy(false);
    }
  }
  const canOpenPdf = course.has_material && (isAdmin || course.enrolled);
  return (
    <Card className="flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <span
          className="rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold
text-brand-700"
        >
          {course.code}
        </span>
        <span className="text-sm text-slate-500">{course.credits} credits</span>
      </div>
      <h2 className="mt-3 text-lg font-semibold text-slate-900">
        {course.title}
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        {course.enrolled_count} enrolled
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {!isAdmin && (
          <Button
            variant={course.enrolled ? "outline" : "primary"}
            onClick={handleToggle}
            disabled={busy}
          >
            {busy
              ? "Please wait..."
              : course.enrolled
                ? "Leave course"
                : "Enroll"}
          </Button>
        )}
        {canOpenPdf && (
          <Button
            as="a"
            href={materialUrl(course.id)}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
          >
            Open PDF
          </Button>
        )}
      </div>
      {!isAdmin && course.has_material && !course.enrolled && (
        <p className="mt-2 text-sm text-slate-500">
          Enroll to open the course PDF.
        </p>
      )}
      {isAdmin && (
        <div className="mt-4 flex flex-col gap-4 border-t border-slate-200 pt-4">
          <MaterialUploader course={course} onChange={onMaterialChange} />
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {confirming ? (
              <>
                <Button variant="danger" onClick={() => onDelete(course)}>
                  Yes, delete
                </Button>
                <Button variant="outline" onClick={() => setConfirming(false)}>
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => onEdit(course)}>
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowStudents(!showStudents)}
                >
                  {showStudents ? "Hide students" : "Students"}
                </Button>
                <Button variant="ghost" onClick={() => setConfirming(true)}>
                  Delete
                </Button>
              </>
            )}
          </div>
          {showStudents && <EnrolledList courseId={course.id} />}
        </div>
      )}
    </Card>
  );
}
