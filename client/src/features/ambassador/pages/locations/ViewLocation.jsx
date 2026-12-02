import ExplorationLocationCard from "../../../locations/components/ExplorationLocationCard";

import AdminFooterCTA from "../../../../shared/components/management/AdminFooterCTA";

import { useLoaderData } from "react-router-dom";

function ViewLocation() {
  const { exploration, location } = useLoaderData();

  const footerCTA = <AdminFooterCTA exploration={exploration} />;

  return (
    <ExplorationLocationCard
      exploration={exploration}
      location={location}
      userCompleted={true}
      footerCTA={footerCTA}
      type="ambassador"
    />
  );
}

export default ViewLocation;
