import type { Activity } from "../types";
import { formatDuration } from "../utils/format";
import { useSavedActivities } from "../context/SavedActivitiesContext";

type Props = {
  activity: Activity;
  onOpen: (activity: Activity) => void;
};

export const ActivityCard = ({ activity, onOpen }: Props) => {
  const { isSaved, saveActivity, unsaveActivity } = useSavedActivities();
  const saved = isSaved(activity.id);

  return (
    <article className="activity-card">
      <button className="image-button" onClick={() => onOpen(activity)} type="button">
        <img src={activity.imageUrl} alt={activity.title} />
      </button>
      <div className="card-body">
        <div>
          <p className="eyebrow">{activity.category}</p>
          <h2>{activity.title}</h2>
          <p className="muted">{activity.area}</p>
        </div>
        <div className="meta-row">
          <span>{activity.rating.toFixed(1)} rating</span>
          <span>{formatDuration(activity.durationMinutes)}</span>
        </div>
        <button
          className={saved ? "button secondary" : "button primary"}
          type="button"
          onClick={() => (saved ? unsaveActivity(activity.id) : saveActivity(activity))}
        >
          {saved ? "Unsave" : "Save"}
        </button>
      </div>
    </article>
  );
};
