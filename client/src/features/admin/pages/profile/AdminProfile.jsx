import styled from "styled-components";
import ProfileHeader from "../../../../shared/components/profile/ProfileHeader";
import ProfileInformation from "../../../../shared/components/profile/ProfileInformation";
import { useLoaderData } from "react-router-dom";

const StyledAdminProfile = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-xl);
`;

function AdminProfile() {
  const { user } = useLoaderData();

  return (
    <StyledAdminProfile>
      <ProfileHeader user={user} />
      <ProfileInformation user={user} />
    </StyledAdminProfile>
  );
}

export default AdminProfile;
