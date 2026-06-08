import { useMemo, useState } from "react";
import { ApiRequestError } from "../api/client";
import type { Activity, Plan, PlanPayload } from "../types";
import { formatDuration } from "../utils/format";
import { Button } from "./shared/Button";
import { TextArea } from "./shared/TextArea";
import { TextInput } from "./shared/TextInput";

type Props = {
  activities: Activity[];
  initialPlan?: Plan;
  activityHelperText?: string;
  defaultSelectedActivityIds?: string[];
  disableUntilValid?: boolean;
  submitLabel: string;
  onSubmit: (payload: PlanPayload) => Promise<void>;
  onCancel?: () => void;
};

type FormErrors = Partial<Record<keyof PlanPayload, string>>;
type PlanPayloadKey = keyof PlanPayload;

const planPayloadKeys = new Set<PlanPayloadKey>([
  "name",
  "date",
  "notes",
  "activityIds",
]);

const toInputDate = (date?: string) => {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
};

const isValidDateInput = (value: string) => {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
};

const toPlanPayloadKey = (field: string) => {
  const key = field.replace(/^body\./, "") as PlanPayloadKey;
  return planPayloadKeys.has(key) ? key : null;
};

export const PlanForm = ({
  activities,
  activityHelperText,
  defaultSelectedActivityIds = [],
  disableUntilValid = false,
  initialPlan,
  submitLabel,
  onSubmit,
  onCancel,
}: Props) => {
  const [name, setName] = useState(initialPlan?.name ?? "");
  const [date, setDate] = useState(toInputDate(initialPlan?.date));
  const [notes, setNotes] = useState(initialPlan?.notes ?? "");
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialPlan?.activities.map((activity) => activity.id) ??
      defaultSelectedActivityIds,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedCount = selectedIds.length;
  const activityById = useMemo(
    () => new Map(activities.map((activity) => [activity.id, activity])),
    [activities],
  );
  const requiredFieldsValid =
    Boolean(name.trim()) &&
    Boolean(date) &&
    isValidDateInput(date) &&
    selectedIds.length > 0;
  const submitDisabled =
    submitting || (disableUntilValid && !requiredFieldsValid);
  const showCompletionHint =
    disableUntilValid &&
    !requiredFieldsValid &&
    activities.length > 0 &&
    !submitting;

  const clearErrors = (...fields: PlanPayloadKey[]) => {
    setErrors((current) => {
      const nextErrors = { ...current };
      fields.forEach((field) => {
        delete nextErrors[field];
      });
      return nextErrors;
    });
  };

  const handleNameChange = (value: string) => {
    setName(value);
    setServerError(null);
    if (value.trim()) clearErrors("name");
  };

  const handleNameBlur = () => {
    if (!name.trim()) {
      setErrors((current) => ({ ...current, name: "Plan name is required." }));
    }
  };

  const handleDateChange = (value: string) => {
    setDate(value);
    setServerError(null);
    if (value && isValidDateInput(value)) clearErrors("date");
  };

  const handleDateBlur = () => {
    if (!date) {
      setErrors((current) => ({ ...current, date: "Date is required." }));
    } else if (!isValidDateInput(date)) {
      setErrors((current) => ({ ...current, date: "Enter a valid date." }));
    }
  };

  const handleNotesChange = (value: string) => {
    setNotes(value);
    setServerError(null);
  };

  const toggleActivity = (activityId: string) => {
    setServerError(null);
    setSelectedIds((current) => {
      const nextIds = current.includes(activityId)
        ? current.filter((id) => id !== activityId)
        : [...current, activityId];
      if (nextIds.length > 0) clearErrors("activityIds");
      if (nextIds.length === 0) {
        setErrors((currentErrors) => ({
          ...currentErrors,
          activityIds: "Choose at least one activity.",
        }));
      }
      return nextIds;
    });
  };

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Plan name is required.";
    if (!date) {
      nextErrors.date = "Date is required.";
    } else if (!isValidDateInput(date)) {
      nextErrors.date = "Enter a valid date.";
    }
    if (activities.length === 0) {
      nextErrors.activityIds =
        "Save at least one activity before creating a plan.";
    } else if (selectedIds.length === 0) {
      nextErrors.activityIds = "Choose at least one activity.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        date,
        notes: notes.trim() || undefined,
        activityIds: selectedIds,
      });
    } catch (error) {
      if (error instanceof ApiRequestError && error.errors?.length) {
        const nextErrors: FormErrors = {};

        error.errors.forEach((issue) => {
          const key = toPlanPayloadKey(issue.field);
          if (key) nextErrors[key] = issue.message;
        });

        setErrors((current) => ({ ...current, ...nextErrors }));
      }

      setServerError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="plan-form" onSubmit={handleSubmit}>
      {serverError ? <div className="inline-error">{serverError}</div> : null}
      <div className="form-grid">
        <TextInput
          label="Plan name"
          value={name}
          onChange={(event) => handleNameChange(event.target.value)}
          onBlur={handleNameBlur}
          placeholder="Saturday in Lagos"
          error={errors.name}
          disabled={submitting}
        />
        <TextInput
          label="Date"
          type="date"
          value={date}
          onChange={(event) => handleDateChange(event.target.value)}
          onBlur={handleDateBlur}
          error={errors.date}
          disabled={submitting}
        />
      </div>
      <TextArea
        label="Notes"
        value={notes}
        onChange={(event) => handleNotesChange(event.target.value)}
        rows={4}
        placeholder="Keep the evening flexible."
        disabled={submitting}
      />
      <section className="picker-section">
        <div className="section-heading">
          <h2>Activities</h2>
          <span>{selectedCount} selected</span>
        </div>
        {activityHelperText ? (
          <p className="section-helper">{activityHelperText}</p>
        ) : null}
        {errors.activityIds ? (
          <span className="field-error">{errors.activityIds}</span>
        ) : null}
        <div className="activity-picker">
          {activities.length === 0 ? (
            <div className="picker-empty">
              Saved activities will appear here after you save them from the
              activities list.
            </div>
          ) : null}
          {activities.map((activity) => {
            const selected = selectedIds.includes(activity.id);
            const displayActivity = activityById.get(activity.id)!;

            return (
              <label
                className={selected ? "pick-row selected" : "pick-row"}
                key={activity.id}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleActivity(activity.id)}
                  disabled={submitting}
                />
                <img src={displayActivity.imageUrl} alt="" />
                <span>
                  <strong>{displayActivity.title}</strong>
                  <small>
                    {displayActivity.area} ·{" "}
                    {formatDuration(displayActivity.durationMinutes)}
                  </small>
                </span>
              </label>
            );
          })}
        </div>
      </section>
      <div className="form-actions">
        {onCancel ? (
          <Button
            variant="secondary"
            type="button"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </Button>
        ) : null}
        <Button type="submit" disabled={submitDisabled}>
          {submitting ? "Saving..." : submitLabel}
        </Button>
      </div>
      {showCompletionHint ? (
        <p className="form-hint">
          Add a plan name, date, and at least one activity to continue.
        </p>
      ) : null}
    </form>
  );
};
