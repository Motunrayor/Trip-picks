import type { Activity } from "../types";
import { useSavedActivities } from "../context/SavedActivitiesContext";
import { formatDuration } from "../utils/format";
import { Button } from "./shared/Button";
import { Modal } from "./shared/Modal";

type Props = {
  activity: Activity;
  onClose: () => void;
};

export const ActivityDetailModal = ({ activity, onClose }: Props) => {
  const { isSaved, saveActivity, unsaveActivity } = useSavedActivities();
  const saved = isSaved(activity.id);

  return (
    <Modal
      eyebrow={activity.category}
      media={<img className="modal-image" src={activity.imageUrl} alt={activity.title} />}
      onClose={onClose}
      subtitle={activity.area}
      title={activity.title}
      titleId="activity-title"
    >
      <p>{activity.description}</p>
      <div className="meta-row wrap">
        <span>{activity.rating.toFixed(1)} rating</span>
        <span>{formatDuration(activity.durationMinutes)}</span>
        <span>{"$".repeat(activity.priceLevel)}</span>
      </div>
      <div className="tags">
        {activity.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <Button
        full
        variant={saved ? "secondary" : "primary"}
        type="button"
        onClick={() => (saved ? unsaveActivity(activity.id) : saveActivity(activity))}
      >
        {saved ? "Remove from saved" : "Save activity"}
      </Button>
    </Modal>
  );
};
